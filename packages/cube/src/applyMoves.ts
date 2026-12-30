import { type Cube, createCube } from "./createCube.js";
import { copyCube } from "./internal/copyCube.js";
import { turnInPlace } from "./internal/turnInPlace.js";
import { movesFromString } from "./movesFromString.js";
import type { Move } from "./moveTokens.js";

/** A non-empty sequence returns a frozen cube. An empty sequence returns the starting cube. */
export function applyMoves(input: string | readonly Move[], cube?: Cube): Cube {
	const moves = typeof input === "string" ? movesFromString(input) : input;
	if (moves.length === 0) return cube ?? createCube();

	const result = cube ? copyCube(cube) : createCube();
	for (const move of moves) turnInPlace(result.state, move);

	// Freeze only the finished copy, including pieces outside the moved layers.
	for (const piece of result.state) {
		Object.freeze(piece.stickers);
		Object.freeze(piece);
	}
	Object.freeze(result.state);
	Object.freeze(result.orientation);
	return Object.freeze(result);
}
