# Configuration

Every top-level key starts with an underscore. That is the library's way of saying "this one is mine"; everything you care about lives inside it.

```
_game        global settings
_settings    the inputs
_material    what to generate
_drawing     values available to the visualizer
_resources   images and fonts
_generation  page setup and batching
_translation languages
_debug       warnings
```

## `_game`

| Key | |
| --- | --- |
| `name` | Name of the generator. |
| `renderer` | A renderer instance. Defaults to `createRenderer()`, which is canvas. |
| `resLoader` | The resource loader. Created for you. |
| `localStorageKey` | Read saved settings from this LocalStorage key. |
| `fileName` | Name of the PDF. Defaults to `name`. |
| `noDefaultSettings` | Drop every built-in setting. |
| `noUploadingCustomResources` | Drop the upload input. |
| `noInkFriendly` | Drop the ink-friendly toggle. |
| `noSeed` | Drop the seed input. |
| `pageSides` | Default single/double sided. |

## `_settings`

Each entry is `{ type, label, remark, default, values, min, max, step, placeholder }`, or a group with `type: SettingType.GROUP` and `folded`.

## `_material`

Each entry is `{ picker, mapper, visualizer, splitDims, fileName, frontDefault, backDefault }`. [Material](/guide/material) explains them.

## `_drawing`

Free-form. Whatever you put here is prepared by the visualizer (scaled by any `CVal`) and reachable with `vis.get("path.to.value")`.

## `_resources`

| Key | |
| --- | --- |
| `base` | Folder the files are in. |
| `filter` | Only load a resource when this returns true. |
| `files` | Per file: `path`, `useAbsolutePath`, `frames`, `loadIf`, `numThumbnails`. |

## `_generation`

| Key | |
| --- | --- |
| `visualizer` | A custom visualizer for everything. |
| `pageOrientation` | `PageOrientation.PORTRAIT` or `LANDSCAPE`. |
| `losslessPdf` | Don't compress the PDF images. |
| `batchSize` | Items drawn per batch. |
| `noBatching` | Turn batching off. |
| `possibleSplitDims` | Allowed split options. |
| `possiblePageSizes` | Allowed page sizes. |
| `possiblePageSides` | Allowed binding options. |
| `possibleItemSizes` | Allowed item sizes. |

Anything else you put here is your own: a generator that always makes four player boards should store `numPlayers: 4` in the config rather than hide it in code.

## `_translation`

| Key | |
| --- | --- |
| `language` | Default language code. |
| `delimitersReplace` | Symbols around a value to replace, default `%`. |
| `delimitersTranslate` | Symbols around a nested translation, default a backtick. |
| `dictionary` | `{ en: { money: "Money" }, nl: { money: "Geld" } }`. |

Use it with `vis.getTranslated("money", { num: 10 })`, where `%num%` in the string is replaced.

## `_debug`

Turns extra warnings on, such as a visualizer drawing outside its canvas, or using a value that was never defined. Leave it off in production; leave it on while writing a visualizer.
