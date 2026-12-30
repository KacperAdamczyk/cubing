import { expect, it } from "vitest";
import { cube } from "#lib/test/sampleCube.js";
import { cubeEntries } from "./cubeEntries.js";

it("flattens the tree in catalog order and preserves each case's parents", () => {
	const entries = cubeEntries(cube);
	expect(entries.map((entry) => entry.case.id)).toEqual(["Cross", "Ub", "Ua", "Aa"]);
	for (const entry of entries) {
		expect(entry.cube).toBe(cube);
		expect(entry.cube.sets).toContain(entry.set);
		expect(entry.set.subsets).toContain(entry.subset);
		expect(entry.subset.cases).toContain(entry.case);
	}
});

it("returns no entries when a cube has no sets", () => {
	expect(cubeEntries({ ...cube, sets: [] })).toEqual([]);
});
