/* What ships beside the compiled modules.
 *
 * `STATIC_FILES` are the vendored files the library loads at runtime by URL instead of importing them.
 * The build copies them into `dist` and `verify.mjs` checks them again afterwards, both from this one
 * list, so the two cannot drift apart.
 *
 * `BUNDLE_FILE` is the standalone <script> build, written by `bun build` rather than copied.
 */
export const STATIC_FILES = [
    ["src/renderers/pixi/pixi.mjs", "renderers/pixi/pixi.mjs"],
    ["src/renderers/pixi/pixi-filters.mjs", "renderers/pixi/pixi-filters.mjs"],
    ["src/core/engine/generated.js", "core/engine/generated.js"],
    ["src/core/engine/generated.d.ts", "core/engine/generated.d.ts"],
];

export const BUNDLE_FILE = "pq-game-material.global.js";

// Everything a host has to serve for the library to work.
export const SHIPPED_FILES = [...STATIC_FILES.map(([, target]) => target), BUNDLE_FILE];
