// The ONLY file that knows where the library lives.
//
// It imports the package, so these tests run against the built `dist`. To cover uncommitted changes
// without a build, point the paths below at `../../../src/layout/...`. Nothing else in this folder
// imports the library directly.

const LIB = "@pandaqi/pq-game-material";

export * from "@pandaqi/pq-game-material/layout/text/index";
export { ResourceText } from "@pandaqi/pq-game-material/layout/resources/resourceText";
export { ResourceGroup } from "@pandaqi/pq-game-material/layout/resources/resourceGroup";
export { ResourceImage } from "@pandaqi/pq-game-material/layout/resources/resourceImage";
export { DropShadowEffect } from "@pandaqi/pq-game-material/layout/effects/dropShadowEffect";
export { OutlineEffect } from "@pandaqi/pq-game-material/layout/effects/outlineEffect";
export { LayoutOperation } from "@pandaqi/pq-game-material/layout/layoutOperation";
export { RendererPandaqi } from "@pandaqi/pq-game-material/renderers/pandaqi/rendererPandaqi";
export { Vector2 } from "@pandaqi/pq-game-material/geometry/vector2";
export { Dims } from "@pandaqi/pq-game-material/geometry/dims";
export { Color } from "@pandaqi/pq-game-material/layout/color/color";
export { StrokeAlign, StrokeType } from "@pandaqi/pq-game-material/layout/values";

export const LIB_PATH = LIB;
