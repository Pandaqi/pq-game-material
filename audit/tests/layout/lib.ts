// The only file that knows where the library lives (same pattern as tests/text/lib.ts): it imports the
// built package, so point these at `../../../src/...` to test uncommitted sources instead.
const LIB = "@pandaqi/pq-game-material";

export { LayoutOperation } from "@pandaqi/pq-game-material/layout/layout-operation";
export { LayoutOperationBuilder } from "@pandaqi/pq-game-material/layout/operation/layout-operation-builder";
export { RendererPandaqi } from "@pandaqi/pq-game-material/renderers/pandaqi/renderer-pandaqi";
export { RendererPandaqiWebGPU } from "@pandaqi/pq-game-material/renderers/pandaqi/renderer-pandaqi-web-gpu";
export { RendererPixi } from "@pandaqi/pq-game-material/renderers/pixi/renderer-pixi";
export { MaterialVisualizer } from "@pandaqi/pq-game-material/renderers/material-visualizer";
export { ResourceShape } from "@pandaqi/pq-game-material/layout/resources/resource-shape";
export { ResourceImage } from "@pandaqi/pq-game-material/layout/resources/resource-image";
export { ResourceGroup } from "@pandaqi/pq-game-material/layout/resources/resource-group";
export { ResourceText } from "@pandaqi/pq-game-material/layout/resources/resource-text";
export { Rectangle } from "@pandaqi/pq-game-material/geometry/shapes/rectangle";
export { Circle } from "@pandaqi/pq-game-material/geometry/shapes/circle";
export { Path } from "@pandaqi/pq-game-material/geometry/path";
export { Dims } from "@pandaqi/pq-game-material/geometry/dims";
export { Vector2 } from "@pandaqi/pq-game-material/geometry/vector2";
export { Color } from "@pandaqi/pq-game-material/layout/color/color";
export { ColorLike } from "@pandaqi/pq-game-material/layout/color/color-like";
export { DropShadowEffect } from "@pandaqi/pq-game-material/layout/effects/drop-shadow-effect";
export { LayoutEffect } from "@pandaqi/pq-game-material/layout/effects/layout-effect";
export { StrokeAlign, StrokeType } from "@pandaqi/pq-game-material/layout/values";
export { TransformationMatrix } from "@pandaqi/pq-game-material/layout/tools/transformation-matrix";
export { TextConfig } from "@pandaqi/pq-game-material/layout/text/text-config";
export { Container, Graphics, Sprite, Texture } from "@pandaqi/pq-game-material/renderers/pixi/pixi.mjs";

export const LIB_PATH = LIB;
