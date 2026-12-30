import type { FaceGrid, Triple } from "../types.js";

export function getColumn<T>(grid: FaceGrid<T>, index: 0 | 2): Triple<T> {
	return [grid[0][index], grid[1][index], grid[2][index]];
}
