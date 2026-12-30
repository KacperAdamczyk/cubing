import { Color, type ColorOrientation } from "./colorSchemes.js";
import { type CubeState, createCubeState } from "./internal/createCubeState.js";

export interface Cube {
	orientation: ColorOrientation;
	state: CubeState;
}

export interface CreateCubeOptions {
	orientation?: ColorOrientation;
}

/** Create a solved cube with white on top and green in front by default. */
export function createCube({
	orientation = { U: Color.W, F: Color.G },
}: CreateCubeOptions = {}): Cube {
	return { orientation: { ...orientation }, state: createCubeState() };
}
