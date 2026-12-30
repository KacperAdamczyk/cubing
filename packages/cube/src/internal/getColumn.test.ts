import { expect, expectTypeOf, test } from "vitest";
import type { FaceGrid, Triple } from "../types.js";
import { getColumn } from "./getColumn.js";

test("reads either outer column from top to bottom", () => {
	const grid: FaceGrid<number> = [
		[1, 2, 3],
		[4, 5, 6],
		[7, 8, 9],
	];
	const left = getColumn(grid, 0);
	expectTypeOf(left).toEqualTypeOf<Triple<number>>();
	expect(left).toEqual([1, 4, 7]);
	expect(getColumn(grid, 2)).toEqual([3, 6, 9]);
});
