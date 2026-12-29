import { loadMaterial } from "../dist/material/index.js";

interface Page { text: string, files: Record<string,string>, themes: string[]|null, folders: string[]|null }

const openPage = (page:Page) => loadMaterial(page.text, {
    themes: page.themes ?? undefined,
    folders: page.folders ?? undefined,
    url: (path) => page.files[path] ?? page.files[path.split("/").pop()] ?? path,
});

(globalThis as any).PQ_MATERIAL = { loadMaterial, openPage };
