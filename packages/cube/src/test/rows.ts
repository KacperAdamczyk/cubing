import type { FaceGrids } from "../types.js";

// Each space separates rows as viewed straight on, preserving all 54 stickers.
export function rows(grids: FaceGrids<string>) {
	return Object.fromEntries(
		Object.entries(grids).map(([face, grid]) => [face, grid.map((row) => row.join("")).join(" ")]),
	);
}
