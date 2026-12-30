import type { Color } from "./colorSchemes.js";
import type { Cube } from "./createCube.js";
import { expandColors } from "./internal/expandColors.js";
import { projectFaceGrids } from "./internal/projectFaceGrids.js";
import type { FaceGrids } from "./types.js";

/** An optional orientation can recolor an existing state without replaying the moves. */
export function toColoredFaceGrids(cube: Cube, orientation = cube.orientation): FaceGrids<Color> {
	return projectFaceGrids(cube, expandColors(orientation));
}
