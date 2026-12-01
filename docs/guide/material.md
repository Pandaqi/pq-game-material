# Material

Every entry in `_material` is one kind of thing you generate.

```js
_material: {
    cards: {
        picker: pickCards,
        mapper: { preset: "card" },
        visualizer: CardVisualizer
    },
    tokens: {
        picker: pickTokens,
        mapper: { preset: "tile" }
    }
}
```

## The picker

A function that returns the items. Nothing more is required: an array of any objects.

```js
const pickCards = () => {
    const amount = config._settings.amount.value;
    return Array.from({ length: amount }, (_, i) => ({ id: i }));
};
```

Your items can be class instances, plain objects, or numbers. The visualizer decides what to do with them, so the shape is entirely up to you. The only rule is that the same item must be drawable from the same data: the generator may draw it more than once (once for the front, once for the back, or for a split version).

## The mapper

A mapper places the items on pages. Most of the time you use a preset:

```js
mapper: { preset: "card" }
```

The presets are `full` (one item per page, no margins), `card` (portrait, ratio 1:1.4), `tile` (square) and `domino` (double squares).

For custom layouts, the options are:

| Key | |
| --- | --- |
| `size` | Grid dimensions, like `Vector2(3, 4)`. |
| `sizeElement` | Aspect ratio of one item, like `Vector2(1, 1)` for squares. |
| `sizeGridForced` | Force the grid, ignoring the rest. |
| `margin` | Page margin. Defaults to a printer-friendly one. |
| `autoStroke` | A thin cut line around each item. On by default. |
| `pageSize`, `pageOrientation` | Override the global page settings. |

## The visualizer

The visualizer receives each item and draws it. If you don't set one, you get `MaterialVisualizer`, which reads `_drawing` and calls your item's `draw(vis)` method.

You only write a custom visualizer when the default cannot do the job. For most games it can.

## Defaults for fronts and backs

If every card has the same back, don't draw it a hundred times:

```js
backDefault: { draw: (vis) => { /* draw the back once */ } }
```

The result is cached and reused. `frontDefault` works the same way for the front. That is a large speedup on a deck of cards with a shared design.

## Per-material overrides

An entry can override the global settings:

- `splitDims`: how items are split across pages, for this material only.
- `fileName`: the file name for this material.

A generator tries to keep everything in one PDF. If two materials need different page sizes or orientations, it has to make more than one file, and those names matter.

## Multiple materials, one PDF

Put several entries in `_material` and the generator draws them all, then assembles the pages. This is how a game with cards, tokens and a board gets one PDF.
