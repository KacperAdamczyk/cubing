import { expect, it } from "vitest";
import { pll } from "#lib/test/sampleCube.js";
import { setIds } from "./setIds.js";

it("lists cases in subset order", () => {
	expect(setIds(pll)).toEqual(["Ub", "Ua", "Aa"]);
});

it("handles an empty set", () => {
	expect(setIds({ ...pll, subsets: [] })).toEqual([]);
});
