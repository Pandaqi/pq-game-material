import { loadGame } from "../game";
import { copies, readMaterial, type Row } from "../core/material/read";
import { getSettingDefault, type GameConfig } from "../settings/configuration";
import { cardStyle, drawBack, drawCard } from "./card";
import { fontCss, gameTheme, panelCss, readTheme, themeFolderUrl, type Theme, type ThemeOptions } from "./theme";

export type CardDrawing = (visualizer:any, card:Row, theme:Theme) => any;

export interface MaterialOptions extends ThemeOptions
{
    draw?: Record<string,CardDrawing>,
}

const canvasOf = (size:{ x: number, y: number }) =>
{
    const canvas = document.createElement("canvas");
    canvas.width = size.x;
    canvas.height = size.y;
    return canvas;
};

const addStyle = (css:string) =>
{
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
};

const loadFonts = async (theme:Theme, options:MaterialOptions) =>
{
    if(typeof document === "undefined" || !document.fonts || !document.head) { return; }
    addStyle(fontCss(theme, options));
    const wanted = Object.values(theme.fonts).flatMap((font) => [`16px "${font.family.split(",")[0].replaceAll('"', "")}"`]);
    await Promise.all(wanted.map((font) => document.fonts.load(font).catch(() => [])));
};

const loadPictures = async (rows:Row[], url:(path:string) => string) =>
{
    const found = new Map<string,HTMLImageElement>();
    if(typeof Image === "undefined") { return found; }
    for(const name of new Set(rows.map((row) => row.picture).filter(Boolean)))
    {
        const image = new Image();
        image.src = url(name);
        try { await image.decode(); found.set(name, image); }
        catch { console.error(`[Material] The picture "${name}" could not be loaded.`); }
    }
    return found;
};

export const materialGame = (text:string, options:MaterialOptions = {}):GameConfig =>
{
    const { work, problems, ok } = readMaterial(text);
    if(!ok) { throw new Error(problems.map((problem) => `Line ${problem.line}: ${problem.what}. ${problem.fix}`).join("\n")); }
    const url = options.url ?? ((path:string) => path);

    const picker = (kind:string, at:number) => () => async (config:GameConfig) =>
    {
        const theme = gameTheme(options.themes, getSettingDefault("inkFriendly", config) ?? false, options.folders);
        const { rows } = work.cards[kind];
        await loadFonts(theme, options);
        const pictures = await loadPictures(rows, url);
        const style = cardStyle(theme, at);
        const own = options.draw?.[kind];
        const card = (row:Row) => ({
            type: kind,
            data: row,
            draw: (visualizer:any) =>
            {
                if(own) { return own(visualizer, row, theme); }
                const canvas = canvasOf(visualizer.size);
                drawCard(canvas.getContext("2d"), visualizer.size, row, style, kind, pictures.get(row.picture));
                return canvas;
            },
            drawBack: (visualizer:any) =>
            {
                const canvas = canvasOf(visualizer.size);
                drawBack(canvas.getContext("2d"), visualizer.size, work.name, style, kind);
                return canvas;
            },
        });
        return rows.flatMap((row) => Array.from({ length: copies(row) }, () => card(row)));
    };

    return {
        _game: { name: work.name, fileName: work.name },
        _settings: { defaults: {}, ...structuredClone(work.settings) },
        _generation: { possiblePageSizes: work.pageSizes as any },
        _material: Object.fromEntries(Object.keys(work.cards).map((kind, at) =>
            [kind, { picker: picker(kind, at), mapper: { preset: work.cards[kind].mapper as any } }])),
    };
};

const fetched = async (path:string) =>
{
    try
    {
        const answer = await fetch(path);
        return answer.ok ? await answer.text() : null;
    }
    catch { return null; }
};

export const loadMaterial = async (text:string, options:MaterialOptions = {}) =>
{
    const named = readMaterial(text).work.head.theme;
    const source = !options.themes && named ? await readTheme(named, fetched) : null;
    const worn = source ? { ...options, themes: [...source.texts], folders: [...source.folders], themeUrl: options.themeUrl ?? themeFolderUrl(source.files) } : options;
    if(worn.themes?.length) { addStyle(panelCss(gameTheme(worn.themes, false, worn.folders), worn)); }
    loadGame(materialGame(text, worn));
};
