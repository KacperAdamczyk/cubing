import { applyMoves } from "./applyMoves.js";
import type { Color } from "./colorSchemes.js";
import type { CreateCubeOptions } from "./createCube.js";
import { toColoredFaceGrids } from "./toColoredFaceGrids.js";
import type { FaceGrids } from "./types.js";

export interface AlgorithmToFacesParams extends CreateCubeOptions {
	algorithm: string;
}

export function algorithmToFaces({
	algorithm,
	orientation,
}: AlgorithmToFacesParams): FaceGrids<Color> {
	return toColoredFaceGrids(applyMoves(algorithm), orientation);
}
