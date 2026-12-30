import { isNotFound } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { getSet } from "./getSet.js";

it("returns the requested set and its cube name", () => {
	const { cubeName, set } = getSet({ cubeId: "3x3", setId: "PLL" });
	expect(cubeName).toBe("3x3");
	expect(set).toMatchObject({ id: "PLL", cubeId: "3x3", viewType: "PLL" });
});

it("rejects a valid set under the wrong cube", () => {
	expect(() => getSet({ cubeId: "2x2", setId: "PLL" })).toThrow(expect.toSatisfy(isNotFound));
});
