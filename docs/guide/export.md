# Exporting a PDF

When the user presses Generate, the library draws everything, lays it out and downloads a PDF. You don't call the PDF code yourself unless you want to.

## What the user chooses

The default settings screen includes:

- **Page size**: A4, A5, Letter, and whatever else you allow in `_generation.possiblePageSizes`.
- **Page sides**: single-sided or double-sided.
- **Item size**: how large each card or token is on the page.
- **Split dimensions**: how the page is divided, like `2x2`.
- **Ink friendly**: a lighter version.
- **Seed**: the same seed gives the same output.

You can remove any of these with `noSeed`, `noInkFriendly`, `noDefaultSettings`, and by limiting the `possible...` arrays.

## Page size and orientation

```js
_generation: {
    pageOrientation: PageOrientation.PORTRAIT,
    possiblePageSizes: [PageSize.A4, PageSize.A5]
}
```

Orientation and size can also be forced per material through the mapper, which is the escape hatch for a board that must be landscape while the cards are portrait. That is also what makes the generator produce more than one PDF: two materials with incompatible page settings cannot share a file.

## Batching

Drawing 200 cards in one go freezes the tab. The generator draws in batches instead, with a progress label, and waits between batches so the browser can breathe.

```js
_generation: {
    batchSize: 10,
    noBatching: false
}
```

A smaller batch is slower but keeps the page responsive. A larger one finishes sooner and may hang the tab. `noBatching` is for debugging, not for production.

## Quality

`_generation.losslessPdf: true` switches image encoding from JPEG to lossless Flate compression. The result is just as sharp and larger than JPEG, but far smaller than an uncompressed PDF. For a print-and-play game that someone will print at home, compression is usually fine; for a file you sell, it is not.

## The file

One PDF, named after `_game.fileName`, or `_game.name` if you didn't set one.

If several materials need different page setups, you get several PDFs, each named after its material's `fileName`.

## Doing it yourself

`generateMaterial(config)` runs the pipeline without the settings UI. That is what the default callback calls, and it is the entry point if you build your own interface:

```js
import { generateMaterial } from "@pandaqi/pq-game-material";
await generateMaterial(config);
```

Make sure `config._settings.*.value` is filled in first; `generateMaterial` reads values, it does not collect them from the DOM.
