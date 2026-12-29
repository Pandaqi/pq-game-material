import { jsonSchema, part, schema } from "../engine/generated.js";

export const PAGE_SIZES = ["a4", "letter", "a5"];
export const SETTING_TYPES = ["yesno", "number", "choice", "text"];
export const MAPPERS = ["card", "tile", "domino", "full"];

const key = (is:string, help:string, more = {}) => ({ is, help, ...more });

export const materialSchema = schema("material", ".material", {
    "page.size": key("list", `The paper it prints on: ${PAGE_SIZES.join(", ")}`),
    version: key("text", "The version of the game"),
}, {
    setting: part("settings", {
        is: key("choice", "What kind of setting", { choices: SETTING_TYPES }),
        label: key("text", "The words beside it"),
        remark: key("text", "A longer explanation"),
        default: key("text", "What it starts as"),
        choices: key("list", "What a choice offers"),
        min: key("number", "The lowest number"),
        max: key("number", "The highest number"),
    }, { many: true }),
    cards: part("lines", {
        mapper: key("choice", "A list of cards of kind: how they sit on the page", { choices: MAPPERS }),
    }, { many: true }),
});

export const materialJsonSchema = () => jsonSchema(materialSchema);
