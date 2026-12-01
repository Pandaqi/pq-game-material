# Rendering

Drawing is the part you write. It takes two ideas: **what** you draw, which is a resource, and **how** you draw it, which is a `LayoutOperation`.

## The draw call

Every item the picker returns needs a `draw` method:

```js
class Card {
    async draw(vis) {
        const group = vis.prepareDraw();

        group.add(
            vis.getResource("cardback"),
            new LayoutOperation({ pos: vis.center, size: vis.size, pivot: Vector2.ZERO })
        );

        const text = new ResourceText(this.name, new TextConfig({ size: 24, font: "Helvetica" }));
        group.add(text, new LayoutOperation({ pos: vis.center, fill: Color.BLACK }));

        return await vis.finishDraw(group);
    }
}
```

The group collects everything, `finishDraw` turns it into a canvas and gives it back to the generator. Keeping it this shape is what lets the same drawing code run on either renderer.

`drawBack(vis)` works the same way for the back of an item.

## Resources

| Class | |
| --- | --- |
| `ResourceImage` | An image, or one frame of a spritesheet. |
| `ResourceText` | A piece of text with a `TextConfig`. |
| `ResourceGroup` | A list of resources drawn together; what `prepareDraw` gives you. |
| `ResourceBox` | A filled rectangle. |
| `ResourceShape` | A path. |
| `ResourceGradient`, `ResourcePattern` | Fills. |
| `ResourceFont` | A loaded font. |

`vis.getResource(key)` returns the one you declared in `_resources`. Everything else you construct yourself.

## LayoutOperation

`pos`, `rot`, `scale`, `size`, `sizeAuto`, `pivot`, `flipX`, `flipY`, `alpha`, `tint`, `fill`, `stroke`, `strokeWidth`, `frame`, `clip`, `mask`, `effects`.

The one default to know: **`pivot` is the centre**, `Vector2(0.5, 0.5)`. So `pos` is the middle of the thing you draw, not its top-left. Set `pivot: Vector2.ZERO` to draw from the top-left instead.

```js
new LayoutOperation({
    pos: new Vector2(50, 100),
    size: new Vector2(200, 280),
    rot: Math.PI,
    alpha: 0.5
});
```

Leave out what you don't need. Reuse a resource or operation across items when it doesn't change.

## Text

```js
const config = new TextConfig({ font: "Helvetica", size: 20, alignHorizontal: TextAlign.CENTER });
const res = new ResourceText("Hello", config);
```

If you don't set a fill, text is black; if you don't set a size, the box grows to fit. Both are sane defaults and both can be overridden on the operation.

## Values that scale

A card can be drawn at any size: A4, A5, one per page, twenty per page. Hard-coded pixels break immediately.

`_drawing` holds values that know how they scale:

```js
_drawing: {
    text: {
        fontSize: new CVal(0.1, "sizeUnit"),
        margin: new CVal(0.5, "sizeUnit")
    }
}
```

`new CVal(value, input)` says: take `value`, and scale it by whatever `input` refers to. `"sizeUnit"` is the smallest side of the item; you can also name another `_drawing` path, or use `sizeX` / `sizeY`.

Read one with a path:

```js
const fontSize = vis.get("text.fontSize");
```

That is also why the visualizer only sees `_drawing` and a few defaults: it cannot depend on things that do not scale.

## The visualizer's own values

| | |
| --- | --- |
| `vis.size` | The item's size. |
| `vis.center` | Its middle. |
| `vis.sizeUnit` | Its smallest side. |
| `vis.inkFriendly` | Whether the user asked for a lighter version. |

## Loading resources

```js
_resources: {
    base: "/images/game",
    files: {
        icon: { path: "icon.png" },
        cards: { path: "cards.png", frames: new Vector2(4, 4) }
    }
}
```

Then `vis.getResource("icon")` is a `ResourceImage`, and `new LayoutOperation({ frame: 3 })` picks one frame.

A resource only loads when something asks for it, so a material that isn't generated costs nothing.

## Renderers

The generator draws through a renderer. `createRenderer()` returns the canvas one, `RendererPandaqi`, which is the default and the right choice for almost everything. `createRenderer({ force: "webgpu" })` returns `RendererPandaqiWebGPU`, which is faster on heavy drawings and needs a working GPU adapter.

```js
import { createRenderer } from "@pandaqi/pq-game-material";

loadGame({
    _game: { renderer: createRenderer({ force: "webgpu" }) }
});
```

`_game.renderer` takes an instance, not a class. Both renderers implement the same interface, so the drawing code does not change.

## Ink friendly

If the user asks for an ink-friendly version, `vis.inkFriendly` is true. Use it to swap fills for outlines and skip large dark areas. Nothing is automatic: it is a flag your drawing code has to honour.
