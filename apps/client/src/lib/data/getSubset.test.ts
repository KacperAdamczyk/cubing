import { isNotFound } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { getSubset } from "./getSubset.js";
import { setSize } from "./setSize.js";

const oll = { cubeId: "3x3", setId: "OLL", subsetId: "Oriented-Edges" };

it("resolves each level of the cube-rooted sidebar tree", () => {
	const { set, cubeName, subset } = getSubset(oll);
	expect(cubeName).toBe("3x3");
	expect(set.viewType).toBe("OLL");
	expect(setSize(set)).toBe(7);
	expect(set.subsets).toContain(subset);
	expect(subset.name).toBe("Oriented Edges");
	expect(subset.cases.every((c) => c.subsetId === subset.id)).toBe(true);
});

it("matches a subset only within its parent set", () => {
	expect(() => getSubset({ ...oll, setId: "PLL" })).toThrow(expect.toSatisfy(isNotFound));
});
