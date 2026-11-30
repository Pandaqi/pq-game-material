# Audit

Checks for the library itself: the unit tests, and the benchmarks that measure the renderers, the
realtime draw layer and tree shaking. Nothing in this folder is published — `files` in `package.json`
only ships `dist/` and the documentation.

```bash
bun run test              # unit tests, no browser
bun run bench:tree-shake  # how much a given import pulls in -> tree-shaking.md
bun run bench:frame       # realtime frame times -> realtime-benchmark.md
bun run demo:webgpu       # builds the WebGPU demo page -> audit-artifacts/webgpu-demo
```

`bench:frame` and `demo:webgpu` need a browser: they bundle an entry from `bench/` and drive it through
`playwright-core`. If Chrome is not where playwright looks for it, point `CHROME_PATH` at it.

The tests (and the benchmarks) import `@pandaqi/pq-game-material`, i.e. the built package, so run
`bun run build` first — that is also what catches a change that compiles but does not load. Each of those
scripts checks for `dist/` first and says so, instead of failing on a module that cannot be found. The type
check is the exception: `tsconfig.json` here resolves the package to `../src`, so it works on a fresh
clone with no `dist` yet, and it checks the harness against the code in the commit.

Benchmarks that drive the games of one particular site stay in that site: they need its game code, not
the library's, and this folder stays free of any project's content.
