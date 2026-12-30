import { expect, it } from "vitest";
import { cube, pll } from "#lib/test/sampleCube.js";
import { cubeSize } from "./cubeSize.js";

it("counts cases across the cube's sets", () => {
	expect(cubeSize(cube)).toBe(4);
	expect(cubeSize({ ...cube, sets: [pll] })).toBe(3);
	expect(cubeSize({ ...cube, sets: [] })).toBe(0);
});
