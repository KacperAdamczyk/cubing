import { expect, it } from "vitest";
import { edges, pll } from "#lib/test/sampleCube.js";
import { filterSet } from "./filterSet.js";

it("keeps all children of a matching set or subset", () => {
	expect(filterSet(pll, "permutation")).toBe(pll);
	expect(filterSet(pll, "edges").subsets).toEqual([edges]);
});

it("keeps only matching cases without changing the source", () => {
	const filtered = filterSet(pll, "ua");
	expect(filtered.subsets).toEqual([{ ...edges, cases: [edges.cases[1]] }]);
	expect(edges.cases).toHaveLength(2);
	expect(filterSet(pll, "missing").subsets).toEqual([]);
});
