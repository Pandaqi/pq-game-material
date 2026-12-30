import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const shared = join(root, "../../../ecosystem/wayward-syntax/scripts/vendor.mjs");

const run = (args: string[], cwd: string) =>
    Bun.spawnSync([process.execPath, join(root, "dist/cli/main.js"), ...args], { cwd, stdout: "pipe", stderr: "pipe" });

describe("the settings panel", () =>
{
    test("has no colours of its own: it wears the theme, and the neutral one without", async () =>
    {
        const { STYLES } = await import("@pandaqi/pq-game-material/settings/styles");
        const own = STYLES.replace(/\/\* neutral \*\/[\s\S]*\/\* end neutral \*\//, "");

        expect(own).toContain("var(--theme-ink, var(--neutral-ink");
        expect(own.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(/g)).toBeNull();
    });

    test("the parts a game imports do not pull in the parser", () =>
    {
        expect(readFileSync(join(root, "dist/index.js"), "utf8")).not.toMatch(/["']\.\/(material|core)\b/);
        expect(readFileSync(join(root, "dist/pq-game-material.global.js"), "utf8")).not.toContain("cards of kind");
    });
});

describe("the commands", () =>
{
    test("new, check and export turn one text file into a page that works offline", () =>
    {
        const folder = mkdtempSync(join(tmpdir(), "pq-material-"));
        try
        {
            expect(run(["new", "sample"], folder).exitCode).toBe(0);
            const check = run(["check", "sample.material", "--json"], folder);
            expect(JSON.parse(check.stdout.toString()).ok).toBe(true);
            expect(run(["export", "sample.material"], folder).exitCode).toBe(0);

            const page = readFileSync(join(folder, "sample.html"), "utf8");
            expect(page).toContain("## cards:");
            expect(page).not.toMatch(/<script[^>]+src=|<link[^>]+href=/);
            expect(run(["check"], folder).exitCode).toBe(2);
        }
        finally { rmSync(folder, { recursive: true, force: true }); }
    });
});

describe("the copy of the shared parser", () =>
{
    test("is what the engine was built from", async () =>
    {
        const { outputs } = await import(join(root, "scripts/generate-engine.mjs"));
        for(const [path, made] of await outputs()) { expect(readFileSync(path, "utf8").replaceAll("\r\n", "\n")).toBe(made); }
    });

    test.skipIf(!existsSync(shared))("is in step with the ecosystem", async () =>
    {
        const { isInStep } = await import(shared);
        expect(await isInStep(root)).toBe(true);
    });
});
