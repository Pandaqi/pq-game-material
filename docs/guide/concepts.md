# Concepts

## The loop

```
settings  →  pick  →  draw  →  map  →  PDF
```

1. **Settings.** The library builds the inputs from `_settings`. The user picks what they want.
2. **Pick.** Your `picker` function returns a list of items: cards, tokens, tiles, whatever the entry describes.
3. **Draw.** Each item is drawn in batches, which keeps the browser responsive and lets it show progress. One visualizer draws them all.
4. **Map.** The drawings are placed on pages in a grid, with cut lines, front/back sides and the page size the user chose.
5. **PDF.** Everything is collected into one file and downloaded.

You write steps 2 and 3. The library does the rest.

## One config object

Everything lives in one object with underscored keys:

| Key | |
| --- | --- |
| `_game` | Name, renderer, page defaults, seed and ink-friendly behaviour. |
| `_settings` | The inputs, and the defaults nearly every generator wants. |
| `_material` | One entry per kind of material: cards, tokens, boards. |
| `_drawing` | Values the visualizer may read, pre-scaled for the current size. |
| `_resources` | Images and fonts to load. |
| `_generation` | Page orientation, batching, allowed page sizes, your own generation settings. |
| `_translation` | Language dictionary and replacements. |
| `_debug` | Extra warnings. |

The underscore is a warning to yourself: the system reads and writes these. Everything else in the object is yours.

## Why one big object

Because a generator is a single pipeline, and every stage needs to see the settings. Passing ten separate objects around means ten chances to forget one.

The cost is that the config gets large. The benefit is that one file describes a whole generator, and you can copy it to start the next game.

## Where settings end up

After the user presses Generate, every setting object keeps its properties and gains a `value`:

```js
config._settings.amount.value   // 9
```

That is why you can read the min and max during generation, and why pressing Generate twice with different settings works without a reload. There is a helper for when the path is long:

```js
import { getSetting } from "@pandaqi/pq-game-material";
const amount = getSetting("amount", config);
```

## Renderers

The default renderer draws through the Canvas 2D API. There is a WebGPU variant of the same renderer for heavy drawings. You choose between them by passing an instance to `_game.renderer`.

Pick the default unless you generate something heavy enough that Canvas is the bottleneck. [Rendering](/guide/rendering) has the details.
