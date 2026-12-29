import { describe, expect, test } from "bun:test";
import { checkMaterial, describe as facts, newMaterial, readMaterial } from "@pandaqi/pq-game-material/core";
import { BROKEN, DECK } from "./fixtures";

describe("a .material file", () =>
{
    test("holds the settings, page sizes and card lists, so the code only draws", () =>
    {
        const { work, problems } = readMaterial(DECK);

        expect(problems).toEqual([]);
        expect(work.name).toBe("Kitchen Rush");
        expect(work.pageSizes).toEqual(["a4", "letter"]);
        expect(work.settings["double-deck"]).toMatchObject({ type: "checkbox", default: false, label: "Two of every card" });
        expect(Object.keys(work.cards)).toEqual(["actions", "ingredients"]);
        expect(work.cards.actions.rows[0]).toEqual({ name: "Swap", value: "2", text: "Trade hands with a neighbour.", amount: "3" });
    });

    test("says for every mistake where it is, why it matters and how to fix it", () =>
    {
        const problems = checkMaterial(BROKEN, "broken.material");

        expect(problems.map((problem) => problem.line)).toEqual([2, 7]);
        for(const problem of problems)
        {
            expect(problem.file).toBe("broken.material");
            expect(problem.what && problem.why && problem.fix).toBeTruthy();
        }
    });

    test("gives the same facts every time", () =>
    {
        const info = facts(DECK);

        expect(info).toMatchObject({ id: "kitchen-rush", title: "Kitchen Rush", players: [2, 4], minutes: 20, count: { cards: 5, kinds: 2 } });
        expect(facts(DECK)).toEqual(info);
    });

    test("that new makes passes check", () =>
    {
        expect(checkMaterial(newMaterial("sea-battle"), "sea-battle.material")).toEqual([]);
        expect(facts(newMaterial("sea-battle")).id).toBe("sea-battle");
    });
});
