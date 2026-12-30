import { expect, it } from "vitest";
import { cube } from "#lib/test/sampleCube.js";
import { algorithmCount } from "./algorithmCount.js";
import { cubeEntries } from "./cubeEntries.js";

it("counts alternatives as well as default algorithms", () => {
	const entries = cubeEntries(cube);
	expect(algorithmCount(entries)).toBe(3);
	expect(algorithmCount(entries.filter(({ case: item }) => item.id === "Ub"))).toBe(2);
});

it("returns zero when there are no cases", () => {
	expect(algorithmCount([])).toBe(0);
});
