# Getting started

## Install

```bash
bun add @pandaqi/pq-game-material
```

## Call it

```js
import { loadGame } from "@pandaqi/pq-game-material";

loadGame({
    _game: {
        name: "My Game"
    },
    _settings: {
        amount: {
            type: "number",
            label: "How many cards?",
            default: 9,
            min: 1,
            max: 54
        }
    },
    _material: {
        cards: {
            picker: () => Array.from({ length: 9 }, (_, i) => ({ id: i })),
            mapper: { preset: "card" },
            visualizer: null // the default MaterialVisualizer
        }
    }
});
```

`loadGame` waits for the page to finish loading, builds the settings interface, and then waits for the user to press Generate.

The thing that decides everything is the config object. [Concepts](/guide/concepts) explains its shape, and [Configuration](/reference/configuration) lists every key.

## The smallest useful config

Three keys do the work:

- `_game`: global settings like the name and the renderer.
- `_settings`: the inputs the reader sees.
- `_material`: what to generate. Each entry is one kind of material with a picker and a mapper.

## Standalone build

```html
<script src="https://unpkg.com/@pandaqi/pq-game-material/dist/pq-game-material.global.js"></script>
<script>PQ_GAME_MATERIAL.loadGame({ /* ... */ });</script>
```

The global build exposes the whole API as `PQ_GAME_MATERIAL`.

## Where it appears

The library inserts the settings interface into the page and replaces the Generate button with a progress label while it works. You do not provide a container; it builds its own.

## Serving jsPDF

The library fetches one file at runtime, the first time a PDF is built:

```
/lib/pq-game-material/tools/pdf/jspdf.js
```

Copy `dist/tools/pdf/jspdf.js` there, or call `setJsPdfUrl()` before the first export. A page that draws without exporting never fetches it.

## Hugo

There is no shortcode. This is a program, not a piece of markup: you need a script that calls `loadGame` with your config.
