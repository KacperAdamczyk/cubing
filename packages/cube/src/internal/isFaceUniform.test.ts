import { expect, test } from "vitest";
import { Face, type FaceGrid } from "../types.js";
import { isFaceUniform } from "./isFaceUniform.js";

test("a single mismatched corner, edge or center breaks uniformity", () => {
	const grid: FaceGrid<Face> = [
		[Face.D, Face.D, Face.D],
		[Face.D, Face.D, Face.D],
		[Face.D, Face.D, Face.D],
	];
	expect(isFaceUniform(grid)).toBe(true);
	for (const row of grid) {
		for (const column of [0, 1, 2]) {
			row[column] = Face.U;
			expect(isFaceUniform(grid)).toBe(false);
			row[column] = Face.D;
		}
	}
});
