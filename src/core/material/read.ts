import { parse, type SyntaxNode, type SyntaxProblem } from "../engine/generated.js";
import { materialSchema, PAGE_SIZES } from "./schema";

export interface MaterialSetting
{
    type: "checkbox"|"number"|"enum"|"text",
    label: string,
    default: boolean|number|string,
    value: boolean|number|string,
    remark?: string,
    values?: string[],
    min?: number,
    max?: number,
}

export type Row = Record<string,string>;

export interface CardList { mapper: string, rows: Row[] }

export interface Material
{
    name: string,
    head: Record<string,string>,
    pageSizes: string[],
    settings: Record<string,MaterialSetting>,
    cards: Record<string,CardList>,
}

export interface Problem { file: string, line: number, what: string, why: string, fix: string }

interface Found { work: Material, problems: SyntaxProblem[] }

const WHY = {
    error: "The game cannot be made as it is written.",
    warning: "Something written here does nothing.",
};

const TYPES = { yesno: "checkbox", number: "number", choice: "enum", text: "text" } as const;

const error = (line:number, why:string, fix:string):SyntaxProblem => ({ line, level: "error", why, fix });

const settingsOf = (node:SyntaxNode) => Object.fromEntries(node.settings.map((one) => [one.key, one.value]));

const list = (value = "") => value.split("|").map((one) => one.trim()).filter(Boolean);

const startValue = (type:string, written:string|undefined, choices:string[]) =>
{
    if(type === "checkbox") { return /^(yes|true|ja)$/i.test(written ?? ""); }
    if(type === "number") { return Number(written ?? 0); }
    return written ?? choices[0] ?? "";
};

const settingOf = (node:SyntaxNode, problems:SyntaxProblem[]):MaterialSetting =>
{
    const written = settingsOf(node);
    const type = TYPES[written.is as keyof typeof TYPES] ?? "text";
    const choices = list(written.choices);
    if(type === "enum" && !choices.length) { problems.push(error(node.line, "A choice has nothing to choose from", "Add choices => one | two")); }
    const start = startValue(type, written.default, choices);
    return {
        type,
        label: written.label ?? node.name,
        default: start,
        value: start,
        ...(written.remark ? { remark: written.remark } : {}),
        ...(choices.length ? { values: choices } : {}),
        ...(written.min ? { min: Number(written.min) } : {}),
        ...(written.max ? { max: Number(written.max) } : {}),
    };
};

const cells = (text:string) => text.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll("\\|", "|"));

const rowsOf = (node:SyntaxNode, problems:SyntaxProblem[]):Row[] =>
{
    const written = node.body.filter((line) => line.text.trim().startsWith("|"));
    if(written.length < 3)
    {
        problems.push(error(node.line, "This list of cards has no cards", "Write a table: a row of names, a row of dashes, then one row per card"));
        return [];
    }
    const names = cells(written[0].text).map((name) => name.toLowerCase());
    if(!names.includes("name")) { problems.push(error(written[0].line, "The cards have no name", "Add a column called name")); }
    return written.slice(2).map((line) =>
    {
        const values = cells(line.text);
        const row = Object.fromEntries(names.map((name, at) => [name, values[at] ?? ""]));
        if(row.amount && !/^\d+$/.test(row.amount)) { problems.push(error(line.line, `"${row.amount}" is no amount`, "Write a whole number, such as 3")); }
        return row;
    });
};

const headProblems = (node:SyntaxNode):SyntaxProblem[] => node.settings
    .filter((one) => one.key === "page.size")
    .flatMap((one) => list(one.value)
        .filter((size) => !PAGE_SIZES.includes(size.toLowerCase()))
        .map((size) => error(one.line, `"${size}" is no page size`, `Use ${PAGE_SIZES.join(", ")}`)));

const find = (text:string):Found =>
{
    const { tree, problems: found } = parse(text, materialSchema);
    const problems = [...found, ...headProblems(tree)];
    const head = settingsOf(tree);
    const parts = (kind:string) => tree.nodes.filter((node) => node.kind === kind);
    const settings = Object.fromEntries(parts("setting").map((node) => [node.name, settingOf(node, problems)]));
    const cards = Object.fromEntries(parts("cards").map((node) => [node.name, { mapper: settingsOf(node).mapper ?? "card", rows: rowsOf(node, problems) }]));
    if(!parts("cards").length) { problems.push(error(1, "There are no cards", "Add a part: ## cards: actions")); }
    const sizes = list(head["page.size"]).map((size) => size.toLowerCase());
    const work = { name: tree.name, head, pageSizes: sizes.length ? sizes : ["a4", "letter"], settings, cards };
    return { work, problems: problems.sort((a, b) => a.line - b.line) };
};

export const readMaterial = (text:string, file = "") =>
{
    const { work, problems } = find(text);
    return {
        work,
        problems: problems.map(({ line, level, why, fix }):Problem => ({ file, line, what: why, why: WHY[level], fix })),
        ok: problems.every((problem) => problem.level !== "error"),
    };
};

export const checkMaterial = (text:string, file:string) => readMaterial(text, file).problems;

export const slug = (name:string) => name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const copies = (row:Row) => /^\d+$/.test(row.amount ?? "") ? Number(row.amount) : 1;

const range = (written?:string):[number,number]|undefined =>
{
    const [low, high] = (written ?? "").split("..").map(Number);
    return low ? [low, high || low] : undefined;
};

export const describe = (text:string) =>
{
    const { work } = find(text);
    const { head } = work;
    const rows = Object.values(work.cards).flatMap((kind) => kind.rows);
    const players = range(head.players);
    return {
        id: head.id ?? slug(work.name),
        title: work.name,
        summary: head.summary ?? "",
        kind: "game",
        languages: [head.language ?? "en"],
        maker: head.maker ?? "",
        version: head.version ?? "",
        seed: head.seed ?? "",
        theme: head.theme ?? "",
        topics: list(head.topics),
        ...(head.minutes ? { minutes: Number(head.minutes) } : {}),
        ...(players ? { players } : {}),
        ai: head.ai ? list(head.ai) : null,
        media: [...new Set(rows.map((row) => row.picture).filter(Boolean))],
        count: { cards: rows.reduce((total, row) => total + copies(row), 0), kinds: Object.keys(work.cards).length },
    };
};

export const newMaterial = (id:string) =>
{
    const name = id.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    return `# ${name}
page.size => a4 | letter
players => 2..4
minutes => 20

## cards: actions
| name | value | text | amount |
|---|---|---|---|
| Swap | 2 | Trade your hand with a neighbour. | 4 |
| Peek | 1 | Look at the top three cards and put them back in any order. | 4 |
`;
};
