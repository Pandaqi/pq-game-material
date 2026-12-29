import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, readMaterial } from "../core/material/read";
import { gameTheme, readTheme } from "../material/theme";

const BUNDLE = join(dirname(fileURLToPath(import.meta.url)), "..", "pq-game-material.material.js");

const MIME:Record<string,string> = {
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
    ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
};

const read = async (path:string) => existsSync(path) ? readFileSync(path, "utf8") : null;

export const themeOf = (value:string, folder:string) =>
    value && value !== "neutral" ? readTheme(value, (path) => read(join(folder, path))) : Promise.resolve(null);

const inline = (path:string) => `data:${MIME[extname(path).toLowerCase()] ?? "application/octet-stream"};base64,${readFileSync(path).toString("base64")}`;

export const missingFiles = (text:string, folder:string) => describe(text).media.filter((name) => !existsSync(join(folder, name)));

export const pageOf = async (text:string, folder:string) =>
{
    const { work } = readMaterial(text);
    const source = await themeOf(work.head.theme, folder);
    const themeRoot = source ? dirname(source.files[source.files.length - 1]) : "";
    const theme = source ? gameTheme([...source.texts], false, [...source.folders]) : null;
    const fonts = theme ? Object.values(theme.fonts).flatMap((font) => font.files.map((one) => one.file)) : [];
    const files:Record<string,string> = {};
    for(const name of describe(text).media) { files[name] = inline(join(folder, name)); }
    for(const name of fonts)
    {
        const path = join(folder, themeRoot, name);
        if(existsSync(path)) { files[name] = inline(path); }
    }
    const data = JSON.stringify({ text, files, themes: source?.texts ?? null, folders: source?.folders ?? null }).replaceAll("<", "\\u003c");
    const bundle = readFileSync(BUNDLE, "utf8").replaceAll("</script", "<\\/script");
    const title = work.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    return `<!DOCTYPE html>
<html lang="${describe(text).languages[0]}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<body>
<script>${bundle}</script>
<script>PQ_MATERIAL.openPage(${data});</script>
</body>
</html>
`;
};
