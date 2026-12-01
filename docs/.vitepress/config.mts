import { defineConfig } from "vitepress";

export default defineConfig({
    title: "PQ Game Material",
    description: "Generate board game material (cards, tokens, boards) in the browser and export a print-ready PDF.",
    base: "/pq-game-material/",
    cleanUrls: true,
    themeConfig: {
        nav: [
            { text: "Guide", link: "/guide/getting-started" },
            { text: "Reference", link: "/reference/configuration" },
        ],
        sidebar: [
            {
                text: "Guide",
                items: [
                    { text: "Getting started", link: "/guide/getting-started" },
                    { text: "Concepts", link: "/guide/concepts" },
                    { text: "Material", link: "/guide/material" },
                    { text: "Rendering", link: "/guide/rendering" },
                    { text: "Exporting a PDF", link: "/guide/export" },
                    { text: "The settings UI", link: "/guide/settings" },
                    { text: "Submodules", link: "/guide/submodules" },
                ],
            },
            {
                text: "Reference",
                items: [
                    { text: "Configuration", link: "/reference/configuration" },
                    { text: "API", link: "/reference/api" },
                ],
            },
        ],
        socialLinks: [{ icon: "github", link: "https://github.com/Pandaqi/pq-game-material" }],
        search: { provider: "local" },
        outline: { level: [2, 3] },
        editLink: {
            pattern: "https://github.com/Pandaqi/pq-game-material/edit/main/docs/:path",
            text: "Edit this page on GitHub",
        },
        footer: {
            message: "Released under the MIT license.",
            copyright: "Made by Pandaqi.",
        },
    },
});
