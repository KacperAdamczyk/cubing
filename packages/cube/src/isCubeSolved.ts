import type { Cube } from "./createCube.js";
import { isFaceUniform } from "./internal/isFaceUniform.js";
import { toFaceGrids } from "./toFaceGrids.js";

/** A fully solved cube may have been rotated as a whole. */
export function isCubeSolved(cube: Cube): boolean {
	const grids = Object.values(toFaceGrids(cube));
	return grids.every(isFaceUniform) && new Set(grids.map((grid) => grid[1][1])).size === 6;
}
