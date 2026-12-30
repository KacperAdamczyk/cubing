import { expect, expectTypeOf, test } from "vitest";
import { applyMoves } from "../applyMoves.js";
import type { FaceGrids } from "../types.js";
import { projectFaceGrids } from "./projectFaceGrids.js";

test("maps stickers by original face even when a value is zero", () => {
	const cube = applyMoves("R");
	const grids = projectFaceGrids(cube, { U: 0, D: 1, F: 2, B: 3, L: 4, R: 5 });
	expectTypeOf(grids).toEqualTypeOf<FaceGrids<number>>();
	expect(grids.U).toEqual([
		[0, 0, 2],
		[0, 0, 2],
		[0, 0, 2],
	]);
	expect(grids.B[0]).toEqual([0, 3, 3]);
});
