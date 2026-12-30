import catalog from "virtual:catalog";
import { describe, expect, it } from "vitest";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import { isAlgorithmCorrect } from "./isAlgorithmCorrect.js";

describe("isAlgorithmCorrect", () => {
	it("treats a solved cube as correct for PLL", () => {
		expect(isAlgorithmCorrect("", "", "PLL")).toBe(true);
	});

	it("treats a disturbed cube as incorrect for PLL", () => {
		expect(isAlgorithmCorrect("R", "", "PLL")).toBe(false);
	});

	it("treats a uniform top layer as correct for OLL", () => {
		expect(isAlgorithmCorrect("", "", "OLL")).toBe(true);
	});

	it("treats a broken top layer as incorrect for OLL", () => {
		expect(isAlgorithmCorrect("R", "", "OLL")).toBe(false);
	});

	it("allows an unoriented last layer after F2L", () => {
		const sune = "R U R' U R U2 R'";
		expect(isAlgorithmCorrect("", sune, "F2L")).toBe(true);
		expect(isAlgorithmCorrect("", sune, "OLL")).toBe(false);
	});

	it("requires the first two layers to stay solved, even with a uniform top", () => {
		expect(isAlgorithmCorrect("", "D", "F2L")).toBe(false);
		expect(isAlgorithmCorrect("", "D", "OLL")).toBe(false);
		expect(isAlgorithmCorrect("", "U", "OLL")).toBe(true);
		expect(isAlgorithmCorrect("", "U", "PLL")).toBe(false);
	});

	it("rejects malformed moves in either input instead of verifying a partial algorithm", () => {
		expect(isAlgorithmCorrect("R", "R' Q", "PLL")).toBe(false);
		expect(isAlgorithmCorrect("Q R", "R'", "PLL")).toBe(false);
		expect(isAlgorithmCorrect("(R", "R')", "PLL")).toBe(false);
	});

	for (const { set, case: item } of catalog.flatMap(cubeEntries)) {
		for (const algorithm of item.algorithms) {
			it(`solves ${set.viewType} for ${algorithm.id} after its setup`, () => {
				expect(isAlgorithmCorrect(item.setup, algorithm.rotations, set.viewType)).toBe(true);
				expect(algorithm.correct).toBe(true);
			});
		}
	}
});
