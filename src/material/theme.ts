import { declarations, lines, NEUTRAL_FONT, readTheme, resolveTheme, toCss, type Theme } from "../core/engine/generated.js";

export type { Theme };
export { readTheme };

export const MATERIAL_LOOK = {
    tool: "material",
    wears: {
        title: "the name on a card",
        panel: "a card",
        label: "the kind and the number on a card",
        picture: "the picture on a card",
        tip: "the rules on a card",
        line: "under the name",
    },
};

export interface ThemeOptions
{
    themes?: string[],
    folders?: string[],
    url?: (path:string) => string,
    themeUrl?: (path:string) => string,
}

export const themeFolderUrl = (files:readonly string[]) =>
{
    const last = files.at(-1) ?? "";
    const folder = last.slice(0, last.lastIndexOf("/") + 1);
    return (path:string) => /^(data:|https?:|\/)/.test(path) ? path : `${folder}${path}`;
};

export const gameTheme = (texts:string[] = [], inkFriendly = false, folders:string[] = []):Theme =>
    resolveTheme([...texts], { look: MATERIAL_LOOK, folders: [...folders], display: inkFriendly ? "print" : "light" });

export const fontCss = (theme:Theme, options:ThemeOptions) =>
{
    const own = toCss(theme, options.themeUrl ?? options.url ?? ((path) => path)).split("\n").filter((line) => line.startsWith("@font-face"));
    return [...(options.themes?.length ? [] : [NEUTRAL_FONT]), ...own].join("\n");
};

export const panelCss = (theme:Theme, options:ThemeOptions) =>
    `.settings{${lines(declarations(theme, options.themeUrl ?? options.url ?? ((path) => path)))}}`;
