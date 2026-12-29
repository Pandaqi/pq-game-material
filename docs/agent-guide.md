# Agent guide

A `.material` file is one game: its settings, page sizes and card lists. Drawing is code, but not needed to start.

## Format

| Where | Keys |
|---|---|
| Head | `# Name`, `theme`, `page.size` (`a4 \| letter \| a5`), `players`, `minutes`, `version`, `language`, `maker`, `id` |
| `## setting: <name>` | `is` (`yesno` `number` `choice` `text`), `label`, `remark`, `default`, `choices`, `min`, `max` |
| `## cards: <kind>` | `mapper` (`card` `tile` `domino` `full`), then a table |

The table needs a `name` column. The plain drawing also reads `value`, `text`, `picture` (a file beside the `.material` file) and `amount` (copies). Other columns are yours, for your own drawing.

A setting shows in the panel. Only your own drawing or picker reads it.

## Commands

| Command | Does |
|---|---|
| `new <id>` | Writes an example |
| `check <file>` | Finds mistakes, with line and fix |
| `preview <file>` | Writes a page in the temp folder and prints its path |
| `export <file>` | Writes `<file>.html`: the settings and a Generate button that downloads the PDF, offline |

Add `--json` for `{ ok, problems, data }`. Exit codes: 0 good, 1 mistakes in the work, 2 wrong use.

## Examples

A game:

```
# Kitchen Rush
page.size => a4 | letter

## cards: actions
| name | value | text | amount |
|---|---|---|---|
| Swap | 2 | Trade your hand with a neighbour. | 4 |
```

With a setting and a theme (`themes/forest/forest.theme` beside the file):

```
# Kitchen Rush
theme => forest

## setting: double-deck
label => Two of every card
is => yesno

## cards: actions
| name |
|---|
| Swap |
| Peek |
```

With your own drawing, in code:

```ts
import { loadMaterial } from "@pandaqi/pq-game-material/material";

loadMaterial(await (await fetch("kitchen-rush.material")).text(), {
    draw: { actions: (visualizer, card, theme) => myCanvas(visualizer.size, card, theme.colors.accent) },
});
```

Your drawing gets the row of the table and the resolved theme: `theme.colors`, `theme.fonts`, `theme.look`. Read settings with `visualizer.config._settings["double-deck"].value`.
