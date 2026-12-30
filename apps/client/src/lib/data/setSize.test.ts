import { expect, it } from "vitest";
import { edges, pll } from "#lib/test/sampleCube.js";
import { setSize } from "./setSize.js";

it("sums the cases in every subset, including an empty one", () => {
	expect(setSize(pll)).toBe(3);
	const empty = { ...edges, cases: [] };
	expect(setSize({ ...pll, subsets: [empty, edges] })).toBe(2);
	expect(setSize({ ...pll, subsets: [] })).toBe(0);
});
