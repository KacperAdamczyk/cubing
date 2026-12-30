import { Face } from "../types.js";
import { createPiece, type Piece } from "./createPiece.js";

const { U, D, B, F, L, R } = Face;

/** Each index tracks the same physical piece through every move. */
export function createCubeState() {
	return [
		// Top, back to front
		createPiece("CORNER", B, L, U),
		createPiece("EDGE", B, U),
		createPiece("CORNER", B, R, U),
		createPiece("EDGE", L, U),
		createPiece("CENTER", U),
		createPiece("EDGE", R, U),
		createPiece("CORNER", F, L, U),
		createPiece("EDGE", F, U),
		createPiece("CORNER", F, R, U),
		// Middle, without the hidden core
		createPiece("EDGE", B, L),
		createPiece("CENTER", B),
		createPiece("EDGE", B, R),
		createPiece("CENTER", L),
		createPiece("CENTER", R),
		createPiece("EDGE", F, L),
		createPiece("CENTER", F),
		createPiece("EDGE", F, R),
		// Bottom
		createPiece("CORNER", B, D, L),
		createPiece("EDGE", B, D),
		createPiece("CORNER", B, D, R),
		createPiece("EDGE", D, L),
		createPiece("CENTER", D),
		createPiece("EDGE", D, R),
		createPiece("CORNER", D, F, L),
		createPiece("EDGE", D, F),
		createPiece("CORNER", D, F, R),
	] satisfies [Piece, ...Piece[]];
}

export type CubeState = ReturnType<typeof createCubeState>;
