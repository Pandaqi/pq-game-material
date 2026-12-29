#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, extname, join, resolve } from "node:path";
import { newMaterial, readMaterial, slug, type Problem } from "../core/material/read";
import { missingFiles, pageOf, themeOf } from "./page";

const HELP = `pq-game-material <command>

  new <id>        write an example game as <id>.material
  check <file>    find mistakes
  preview <file>  write a page to try it, and say where it is
  export <file>   write <file>.html: the whole game, offline

  --json          answer as one object
`;

interface Answer { ok: boolean, problems: Problem[], data: unknown, say?: string }

const WRONG_USE = 2;

const examine = async (path:string):Promise<Answer> =>
{
    const file = basename(path);
    const text = readFileSync(path, "utf8");
    const folder = dirname(path);
    const { work, problems, ok } = readMaterial(text, file);
    const lineOf = (word:string) => text.split("\n").findIndex((line) => line.includes(word)) + 1;
    const lost = missingFiles(text, folder).map((name) => (
        { file, line: lineOf(name), what: `The picture "${name}" is not there`, why: "Its cards would be printed without it.", fix: "Put the file beside the .material file, or correct the name" }));
    const theme = work.head.theme;
    const unknown = theme && theme !== "neutral" && !await themeOf(theme, folder)
        ? [{ file, line: lineOf(theme), what: `There is no theme "${theme}"`, why: "The game would look neutral.", fix: `Add themes/${theme}/${theme}.theme beside the file` }]
        : [];
    const all = [...problems, ...lost, ...unknown];
    return { ok: ok && !lost.length && !unknown.length, problems: all, data: { name: work.name, kinds: Object.keys(work.cards) } };
};

const write = async (path:string, into:string):Promise<Answer> =>
{
    const answer = await examine(path);
    if(!answer.ok) { return answer; }
    mkdirSync(dirname(into), { recursive: true });
    writeFileSync(into, await pageOf(readFileSync(path, "utf8"), dirname(path)), "utf8");
    return { ...answer, data: { page: into }, say: into };
};

const create = async (id:string):Promise<Answer> =>
{
    const file = resolve(`${slug(id)}.material`);
    if(existsSync(file)) { return { ok: false, problems: [{ file, line: 1, what: "That file exists", why: "It would be overwritten.", fix: "Choose another id" }], data: null }; }
    writeFileSync(file, newMaterial(slug(id)), "utf8");
    return { ok: true, problems: [], data: { file }, say: file };
};

const name = (path:string) => basename(path, extname(path));

const COMMANDS:Record<string,(target:string) => Promise<Answer>> = {
    new: create,
    check: (target) => examine(resolve(target)),
    preview: (target) => write(resolve(target), join(tmpdir(), "pq-game-material", `${name(target)}.html`)),
    export: (target) => write(resolve(target), resolve(`${name(target)}.html`)),
};

const report = (answer:Answer, asJson:boolean) =>
{
    const { say, ...rest } = answer;
    if(asJson) { console.log(JSON.stringify(rest)); return; }
    for(const problem of answer.problems) { console.log(`${problem.file}:${problem.line} ${problem.what}. ${problem.fix}.`); }
    if(answer.ok) { console.log(say ?? "All good."); }
};

const main = async (args:string[]) =>
{
    const asJson = args.includes("--json");
    const [command, target] = args.filter((arg) => arg !== "--json");
    if(command === "--help") { console.log(HELP); return 0; }
    const run = COMMANDS[command];
    const missing = command !== "new" && target && !existsSync(target);
    if(!run || !target || missing)
    {
        console.error(missing ? `There is no file ${target}.` : HELP);
        return WRONG_USE;
    }
    const answer = await run(target);
    report(answer, asJson);
    return answer.ok ? 0 : 1;
};

process.exitCode = await main(process.argv.slice(2));
