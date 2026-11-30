/* Runs the freshly built package the way a consumer does: imports the ESM entry point, then evaluates
 * the standalone IIFE bundle.
 *
 * `bun build` only proves the module graph *resolves*; a module that resolves but does not load still
 * bundles fine and only throws at evaluation time.
 * `bun run build` calls this, so `npm publish` -- which goes through `prepublishOnly` -- cannot ship a
 * build that throws on import.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/* The library draws in a browser, and a few modules touch a DOM class while they are being defined
 * (`new DOMMatrix()` for the default canvas state). Give it the handful a browser would have, so the
 * smoke test can run outside one; it never draws, so these stubs are not implemented. */
const DOM_STUBS = [
    ["DOMMatrix", class DOMMatrix { constructor() { Object.assign(this, { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }); } }],
    ["document", { createElement: () => ({}), documentElement: {}, head: {}, body: {}, addEventListener() {} }],
    ["navigator", { userAgent: "smoke" }],
];
for(const [name, value] of DOM_STUBS) { globalThis[name] ??= value; }

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const entry = (file) => pathToFileURL(join(dist, file)).href;

const library = await import(entry("index.js"));
assert.equal(typeof library.loadGame, "function", "dist/index.js does not export loadGame()");
assert.equal(typeof library.generateMaterial, "function", "dist/index.js does not export generateMaterial()");

const standalone = readFileSync(join(dist, "pq-game-material.global.js"), "utf8");
new Function(standalone)();

assert.equal(typeof globalThis.PQ_GAME_MATERIAL.loadGame, "function", "the IIFE bundle does not define PQ_GAME_MATERIAL.loadGame");

console.log("smoke: dist/index.js imports, and the IIFE bundle defines PQ_GAME_MATERIAL");
