import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const vendor = join(root, "vendor/wayward-syntax/src");
const entry = join(root, "src/core/engine/entry.js");

const text = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");

const stamp = () =>
{
    const inputs = readdirSync(vendor, { recursive: true, withFileTypes: true })
        .filter((one) => one.isFile())
        .map((one) => join(one.parentPath ?? one.path, one.name))
        .sort();
    const hash = createHash("sha256");
    for(const path of [entry, ...inputs]) { hash.update(text(path)); }
    return hash.digest("hex").slice(0, 16);
};

const engine = async () =>
{
    const built = await Bun.build({ entrypoints: [entry], target: "browser", format: "esm", minify: true });
    if(!built.success) { throw new Error(built.logs.join("\n")); }
    const code = (await built.outputs[0].text()).replaceAll("\r\n", "\n");
    return `${code}export const STAMP = "${stamp()}";\n`;
};

const neutral = () => `export const NEUTRAL_CSS = ${JSON.stringify(text(join(vendor, "modules/theme/neutral/neutral.css")))};\n`;

export const outputs = async () => [
    [join(root, "src/core/engine/generated.js"), await engine()],
    [join(root, "src/settings/neutral-generated.ts"), neutral()],
];

if(process.argv[1] === fileURLToPath(import.meta.url))
{
    for(const [path, made] of await outputs())
    {
        if(!process.argv.includes("--check")) { writeFileSync(path, made, "utf8"); }
        else if(text(path) !== made)
        {
            console.error(`${path} is out of date. Run \`bun run gen:engine\`, so the package carries the current parser and theme.`);
            process.exit(1);
        }
    }
}
