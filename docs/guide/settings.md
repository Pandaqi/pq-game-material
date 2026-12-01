# The settings UI

Every entry in `_settings` becomes an input on the page.

```js
_settings: {
    amount: {
        type: "number",
        label: "How many cards?",
        remark: "Between 1 and 54",
        default: 9,
        min: 1,
        max: 54,
        step: 1
    }
}
```

## Types

| Type | Input |
| --- | --- |
| `SettingType.TEXT` | A text field. |
| `SettingType.NUMBER` | A number, with optional `min`, `max`, `step`. |
| `SettingType.CHECK` | A checkbox. |
| `SettingType.ENUM` | A dropdown, from `values`. |
| `SettingType.MULTI` | Several checkboxes, output is the list of the ones that are on. |
| `SettingType.INPUT` | A file upload. |
| `SettingType.GROUP` | Not an input: groups the entries inside it into a foldable section. |

Each entry also takes `label`, `remark` (a tooltip), `default` (or `value`) and `placeholder`.

## Groups

```js
_settings: {
    quantities: {
        type: "group",
        folded: true,
        label: "Amounts",
        amount: { type: "number", label: "Cards", default: 9 }
    }
}
```

The `group` entry turns into a section; everything else inside it goes into that section.

## Reading the values

After Generate, every setting object keeps its definition and gains a `value`:

```js
const amount = config._settings.quantities.amount.value;
```

There is a helper for long paths:

```js
import { getSetting } from "@pandaqi/pq-game-material";
getSetting("quantities.amount", config);
```

Reading through the config object is the most direct thing, and the reason the config stays so big: there is one place where every value comes from.

## The defaults

Unless you set `noDefaultSettings`, these inputs are added for you:

| Setting | |
| --- | --- |
| `resources` | The files the user uploaded. |
| `pageSize` | Page size. |
| `pageSides` | Single or double sided. |
| `itemSize` | How large each item is. |
| `inkFriendly` | Lighter drawing. |
| `seed` | Same seed, same result. |
| `splitDims` | Page division, like `2x2`. |
| `language` | Which translation to use. |

Turn off individual ones with `noSeed` and `noInkFriendly`, or all of them with `noDefaultSettings`.

## Saved settings

`_game.localStorageKey` makes the library read settings from that LocalStorage key and merge them over the config. It only reads: writing your own values there is up to you.

## Custom resources

If the page is opened from disk, the browser cannot load local images for the generator. The default settings include an upload input for exactly that case; the files land in `config._settings.defaults.resources.value` and are handed to the resource loader. Set `noUploadingCustomResources` to remove the input when you host the page properly.
