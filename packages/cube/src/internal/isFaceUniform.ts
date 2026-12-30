import type { Face, FaceGrid } from "../types.js";

export function isFaceUniform(grid: FaceGrid<Face>): boolean {
	return grid.every((row) => row.every((sticker) => sticker === grid[1][1]));
}
