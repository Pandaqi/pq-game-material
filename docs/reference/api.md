# API

```js
import {
    loadGame,
    generateMaterial,
    defaultGameCallback,
    getSetting,
    getMaterialDataForRulebook,
    MaterialVisualizer,
    GridMapper,
    ResourceLoader,
    CVal,
    Vector2
} from "@pandaqi/pq-game-material";
```

## loadGame

```js
loadGame(config)
```

Waits for the page to load, builds the settings interface from `_settings`, and wires the Generate button to `defaultGameCallback`. Returns nothing.

## generateMaterial

```js
await generateMaterial(config)
```

Runs the whole pipeline: pick, draw, map, PDF, download. It expects the settings' `value` fields to be filled in, which `loadSettings` does when the user presses Generate.

## defaultGameCallback

```js
await defaultGameCallback(config)
```

What the Generate button runs: reads the settings from the DOM, then calls `generateMaterial`. Pass your own callback to `loadSettings` if you want a different button behaviour.

## getSetting

```js
getSetting("quantities.amount", config)   // the .value of that setting
```

## Renderers

| | |
| --- | --- |
| `createRenderer(params)` | Returns a renderer. `{ force: "webgpu" }` picks the WebGPU variant; anything else gives the canvas one. |
| `RendererPandaqi` | Canvas 2D drawing. The default. |
| `RendererPandaqiWebGPU` | The same renderer on WebGPU. |

Both implement the same drawing interface, so a visualizer written for one works with the other. `_game.renderer` takes an instance.

## MaterialVisualizer

The default visualizer. It is constructed with the config and the item size, exposes `size`, `center`, `sizeUnit`, `inkFriendly`, `get(path)`, `getResource(key)`, `getTranslated(key, params)`, `prepareDraw()` and `finishDraw(group)`, and calls your item's `draw`/`drawBack`.

## GridMapper

Places items on a page: computes cells from `size`, `sizeElement`, margins, page size and orientation, and gives each item its position and scale.

## ResourceLoader

Loads images and fonts, cuts spritesheets into frames, and can generate thumbnails. `planLoadMultiple(files, config)` is what the library calls before generation.

## CVal

```js
new CVal(value, input)
```

A value that scales. `input` says what to scale it by: `sizeUnit` (the smallest side of the item), `sizeX`, `sizeY`, or the path of another value in `_drawing`. A `CVal` with no input stays as it is.

## Vector2

```js
new Vector2(x, y)
```

Used everywhere for sizes and positions: `.x`, `.y`, `.clone()`, `.add()`, `.sub()`, `.scale()`, `.length()`, `.normalize()`, plus the static helpers.

## Settings

`loadSettings(config, callback)` builds the UI, `readSettings` reads it back. `SettingType` is the enum of input types, `PageSize`, `PageOrientation`, `PageSides` and `ItemSize` are the options for the built-in settings.

## Entries

| Import | |
| --- | --- |
| `@pandaqi/pq-game-material` | Everything, plus the `structuredClone` fallback. |
| `@pandaqi/pq-game-material/draw` | Drawing functions only. |
| `@pandaqi/pq-game-material/geometry` | Vectors, shapes, graphs, paths. |
| `@pandaqi/pq-game-material/layout` | Canvas, colour, grid, text layout. |
| `@pandaqi/pq-game-material/renderers` | `MaterialVisualizer` and the renderer factory. |
| `@pandaqi/pq-game-material/tools/pdf` | PDF helpers. |
| `@pandaqi/pq-game-material/tools/pdf/jspdfLoader` | `setJsPdfUrl`. |
