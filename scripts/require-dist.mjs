/* The tests and benchmarks import `@pandaqi/pq-game-material` by name, which resolves through `exports`
 * to `dist/`. On a fresh clone that directory does not exist yet, and the only thing Bun can say about
 * it is a module-not-found from deep inside the import graph. This runs first (`pretest` and friends)
 * and says what to do instead.
 *
 * `bun run typecheck` does not call it: the audit tsconfig resolves the package to `src`, so type
 * checking works without a build.
 */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

if(!existsSync(join(root, "dist", "index.js")))
{
    console.error(`
dist/ has not been built yet, and the tests and benchmarks import the package by name.

    bun run build      # writes dist/ (ESM + .d.ts, the runtime files and the IIFE bundle)
`);
    process.exit(1);
}
