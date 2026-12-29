export { parse } from "../../../vendor/wayward-syntax/src/core/parse.ts";
export { jsonSchema } from "../../../vendor/wayward-syntax/src/modules/generate/json-schema.ts";
export { part, schema } from "../../../vendor/wayward-syntax/src/modules/schemas/common.ts";
export { resolveTheme, toCss } from "../../../vendor/wayward-syntax/src/entries/theme.ts";
export { declarations, lines } from "../../../vendor/wayward-syntax/src/entries/theme-web.ts";
export { readTheme } from "../../../vendor/wayward-syntax/src/entries/theme-load.ts";
import font from "../../../vendor/wayward-syntax/src/modules/theme/neutral/neutral-font.css" with { type: "text" };

export const NEUTRAL_FONT = font;
