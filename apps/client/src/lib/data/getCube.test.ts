import catalog from "virtual:catalog";
import { isNotFound } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { cubeSize } from "./cubeSize.js";
import { getCube } from "./getCube.js";
import { setSize } from "./setSize.js";

it("returns the single 3x3 cube with its sets and cases", () => {
	expect(catalog.map((cube) => cube.id)).toEqual(["3x3"]);
	const cube = getCube({ cubeId: "3x3" });
	expect(cube.sets.map((set) => set.id).sort()).toEqual(["F2L", "OLL", "PLL"]);
	expect(cubeSize(cube)).toBe(29);
	expect(cube.sets.reduce((n, set) => n + setSize(set), 0)).toBe(29);
});

it("rejects an unknown cube", () => {
	expect(() => getCube({ cubeId: "2x2" })).toThrow(expect.toSatisfy(isNotFound));
});
