# PQ Game Material

Draws board game material in the browser and exports it as a print-ready PDF: cards, tokens, tiles, boards, everything on a page in a grid, cut lines included.

![A generated PDF of game material](/pq-game-material-example.png)

I built it because hosting high-resolution PDFs for every free game was too expensive, and because my laptop could not run Illustrator. Generating the material instead meant that players could also tweak the settings and print exactly the game they wanted.

This is the framework behind every print-and-play Pandaqi game. It is generic enough for any project, but it is tailored to one use case: generating material for a tabletop game.

## Start here

- [Getting started](/guide/getting-started) — a generator on a page.
- [Concepts](/guide/concepts) — the loop from settings to PDF.
- [Material](/guide/material) — pickers, mappers and visualizers.
- [Rendering](/guide/rendering) — drawing the actual cards.
- [Exporting a PDF](/guide/export) — pages, grids, batching.
- [The settings UI](/guide/settings) — the inputs the user sees.
- [Submodules](/guide/submodules) — using the drawing or geometry code on its own.
- [Configuration](/reference/configuration) — every key.

## No PDF library to fetch

PDFs are written by the bundled `@pandaqi/pq-webprint` library, so nothing extra is fetched when a PDF is built. The only runtime file is Pixi (~790 KB), loaded when you use `RendererPixi`.
