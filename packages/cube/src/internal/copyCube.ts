import type { Cube } from "../createCube.js";
import type { CubeState } from "./createCubeState.js";

export function copyCube({ orientation, state }: Cube): Cube {
	return {
		orientation: { ...orientation },
		// map preserves the order and type of every piece in the tuple.
		state: state.map(({ type, stickers }) => ({ type, stickers: { ...stickers } })) as CubeState,
	};
}
