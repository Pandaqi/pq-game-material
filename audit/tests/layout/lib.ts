// The only file that knows where the library lives (same pattern as tests/text/lib.ts): it imports the
// built package, so point these at `../../../src/...` to test uncommitted sources instead.
const LIB = "@pandaqi/pq-game-material";

export { LayoutOperation } from "@pandaqi/pq-game-material/layout/layoutOperation";
export { LayoutOperationBuilder } from "@pandaqi/pq-game-material/layout/operation/layoutOperationBuilder";
export { RendererPandaqi } from "@pandaqi/pq-game-material/renderers/pandaqi/rendererPandaqi";
export { RendererPandaqiWebGPU } from "@pandaqi/pq-game-material/renderers/pandaqi/rendererPandaqiWebGPU";
export { RendererPixi } from "@pandaqi/pq-game-material/renderers/pixi/rendererPixi";
export { MaterialVisualizer } from "@pandaqi/pq-game-material/renderers/materialVisualizer";
export { ResourceShape } from "@pandaqi/pq-game-material/layout/resources/resourceShape";
export { ResourceImage } from "@pandaqi/pq-game-material/layout/resources/resourceImage";
export { ResourceGroup } from "@pandaqi/pq-game-material/layout/resources/resourceGroup";
export { ResourceText } from "@pandaqi/pq-game-material/layout/resources/resourceText";
export { Rectangle } from "@pandaqi/pq-game-material/geometry/shapes/rectangle";
export { Circle } from "@pandaqi/pq-game-material/geometry/shapes/circle";
export { Path } from "@pandaqi/pq-game-material/geometry/path";
export { Dims } from "@pandaqi/pq-game-material/geometry/dims";
export { Vector2 } from "@pandaqi/pq-game-material/geometry/vector2";
export { Color } from "@pandaqi/pq-game-material/layout/color/color";
export { ColorLike } from "@pandaqi/pq-game-material/layout/color/colorLike";
export { DropShadowEffect } from "@pandaqi/pq-game-material/layout/effects/dropShadowEffect";
export { LayoutEffect } from "@pandaqi/pq-game-material/layout/effects/layoutEffect";
export { StrokeAlign, StrokeType } from "@pandaqi/pq-game-material/layout/values";
export { TransformationMatrix } from "@pandaqi/pq-game-material/layout/tools/transformationMatrix";
export { TextConfig } from "@pandaqi/pq-game-material/layout/text/textConfig";
export { Container, Graphics, Sprite, Texture } from "@pandaqi/pq-game-material/renderers/pixi/pixi.mjs";

export const LIB_PATH = LIB;
