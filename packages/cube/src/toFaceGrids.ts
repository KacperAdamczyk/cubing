import type { Cube } from "./createCube.js";
import { projectFaceGrids } from "./internal/projectFaceGrids.js";
import { Face, type FaceGrids } from "./types.js";

/** Each sticker is identified by its original face, independent of the color scheme. */
export function toFaceGrids(cube: Cube): FaceGrids<Face> {
	return projectFaceGrids(cube, Face);
}
