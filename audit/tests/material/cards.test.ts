import { describe, expect, test } from "bun:test";
import { cardStyle, drawCard, gameTheme, materialGame, themeFolderUrl } from "@pandaqi/pq-game-material/material";
import { DECK, NIGHT } from "./fixtures";

const recorder = () =>
{
    const colours = new Set<string>();
    const fonts = new Set<string>();
    const words: string[] = [];
    const context: any = new Proxy({ measureText: (text: string) => ({ width: text.length * 10 }), fillText: (text: string) => words.push(text) }, {
        get: (target: any, key: string) => target[key] ?? (() => {}),
        set: (target: any, key: string, value: any) =>
        {
            if(key === "fillStyle" || key === "strokeStyle") { colours.add(value); }
            if(key === "font") { fonts.add(value); }
            target[key] = value;
            return true;
        },
    });
    return { context, colours, fonts, words };
};

const SWAP = { name: "Swap", value: "2", text: "Trade hands with a neighbour." };

const draw = (texts: string[], inkFriendly = false) =>
{
    const seen = recorder();
    drawCard(seen.context, { x: 750, y: 1050 }, SWAP, cardStyle(gameTheme(texts, inkFriendly), 0), "actions");
    return seen;
};

describe("a card wears the theme", () =>
{
    test("without a theme it is the neutral one", () =>
    {
        const { colours, fonts } = draw([]);

        expect([...colours]).toContain(gameTheme([]).colors["mark-1"]);
        expect([...colours]).toContain(gameTheme([]).colors.surface);
        expect([...fonts].join()).toContain("Figtree");
    });

    test("a theme made for another tool dresses it, unchanged and without problems", () =>
    {
        const plain = draw([]);
        const night = draw([NIGHT]);

        expect(gameTheme([NIGHT]).problems).toEqual([]);
        expect([...night.colours]).not.toEqual([...plain.colours]);
        expect([...night.fonts].join()).toContain("Georgia");
        expect([...night.fonts].join()).toContain("Verdana");
        expect([...night.fonts].join()).not.toContain("Figtree");
    });

    test("ink friendly prints on white, and keeps the theme's fonts", () =>
    {
        const night = draw([NIGHT], true);

        expect(night.colours.has("#1b2a38")).toBe(false);
        expect([...night.fonts].join()).toContain("Georgia");
    });

    test("name, number, rules and kind are all written on it", () =>
    {
        const { words } = draw([]);

        expect(words.join(" ")).toContain("Swap");
        expect(words.join(" ")).toContain("2");
        expect(words.join(" ")).toContain("neighbour");
        expect(words.join(" ").toLowerCase()).toContain("actions");
    });
});

describe("a game made from a .material file", () =>
{
    test("has the file's settings and page sizes, and as many cards as the amounts say", () =>
    {
        const config = materialGame(DECK);

        expect(config._game.name).toBe("Kitchen Rush");
        expect(config._settings["double-deck"]).toMatchObject({ type: "checkbox" });
        expect(config._generation.possiblePageSizes).toEqual(["a4", "letter"]);
        expect(Object.keys(config._material)).toEqual(["actions", "ingredients"]);
    });

    test("hands the code each row and the theme, so drawing stays code", async () =>
    {
        const drawn: any[] = [];
        const config = materialGame(DECK, { themes: [NIGHT], draw: { actions: (vis, card, theme) => { drawn.push([card.name, theme.colors.paper]); return null; } } });
        const cards = await (config._material.actions.picker() as any)(config);

        expect(cards.length).toBe(4);
        cards[0].draw({});
        expect(drawn).toEqual([["Swap", "#101820"]]);
    });
});

describe("a theme read on a web page", () =>
{
    test("finds its own fonts in its own folder, not beside the page", () =>
    {
        const url = themeFolderUrl(["themes/night/night.theme"]);

        expect(url("fonts/a.woff2")).toBe("themes/night/fonts/a.woff2");
        expect(url("data:font/woff2;base64,AA")).toBe("data:font/woff2;base64,AA");
    });
});
