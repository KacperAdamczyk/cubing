import { expect, it } from "vitest";
import { cube, edges, pll } from "#lib/test/sampleCube.js";
import { getCaseGroups } from "./getCaseGroups.js";

it("lists nonempty subsets in their original order with their owning sets", () => {
	const groups = getCaseGroups(cube.sets);
	expect(groups.map(({ set, subset }) => [set.id, subset.id])).toEqual([
		["OLL", "oriented"],
		["PLL", "edges"],
		["PLL", "corners"],
	]);
});

it("can narrow the list to a single subset and skips empty groups", () => {
	expect(getCaseGroups(cube.sets, "edges")).toEqual([{ set: pll, subset: edges }]);
	expect(getCaseGroups(cube.sets, "unknown")).toEqual([]);
	const empty = { ...edges, cases: [] };
	expect(getCaseGroups([{ ...pll, subsets: [empty] }])).toEqual([]);
});
