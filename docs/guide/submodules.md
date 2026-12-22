# Submodules

The package is one library, but you do not have to take all of it. Every part is reachable on its own, and the barrel is the only entry with side effects.

## Importing a part

```js
import { Vector2 } from "@pandaqi/pq-game-material/geometry/vector2";
import { Graph } from "@pandaqi/pq-game-material/geometry/graphs";
import { drawText } from "@pandaqi/pq-game-material/draw";
```

Any folder with an `index.ts` has its own entry, so `geometry/graphs` works and so does `geometry/shapes` or `layout/canvas`.

Importing a deep path never loads the rest. That is what lets a bundler drop the generator and the PDF code when all you wanted was the geometry.

## What is in each part

| Entry | |
| --- | --- |
| `draw` | Drawing functions: shapes, text, lines, clipping, gradients. |
| `geometry` | `Vector2`, `Transform`, and the shape, graph, path and intersection helpers. |
| `layout` | Canvas setup, colour handling, the grid mapper, text layout. |
| `renderers` | `MaterialVisualizer`, `createRenderer`, `RendererPandaqi`, `RendererPandaqiWebGPU`. |
| `settings` | The settings UI, `getSetting`, the config types. |
| `tools` | Collections, PDF helpers, DOM helpers, random numbers, timing. |
| `game` | `loadGame`, the default callback. |
| `generateMaterial` | The pipeline without the UI. |

## The barrel

```js
import { loadGame, Vector2, MaterialVisualizer } from "@pandaqi/pq-game-material";
```

This imports `./setup`, which adds a `structuredClone` fallback for old Safari and creates the `window.PQ_GAME_MATERIAL` marker. If you only use one submodule, avoid the barrel and those side effects never run.

## The PDF writer

PDFs are written by the bundled `@pandaqi/pq-webprint` package, so there is no PDF library to fetch and no loader to configure. `PdfBuilder.create()` stays async and `addImage()`/`downloadPDF()` return Promises because each page is encoded and appended as it arrives.

## Using it with pq-rulebook

Both frameworks describe the same game. `getMaterialDataForRulebook(config)` prepares the material part of a config for a rulebook's interactive example, so a rulebook can draw your actual game pieces:

```js
import { getMaterialDataForRulebook } from "@pandaqi/pq-game-material";
await sim.loadMaterialCustom(getMaterialDataForRulebook(CONFIG));
```

That is the only coupling between the two packages, and it is optional.
