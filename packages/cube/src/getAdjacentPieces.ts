import { getColumn } from "./internal/getColumn.js";
import { reverseTriple } from "./internal/reverseTriple.js";
import { type AdjacentPieces, Face, type FaceGrids } from "./types.js";

/** Surrounding stickers in the order they appear when looking at the given face. */
export function getAdjacentPieces<T>(
	{ U, D, F, B, L, R }: FaceGrids<T>,
	face: Face,
): AdjacentPieces<T> {
	switch (face) {
		case Face.U:
			return {
				Top: reverseTriple(B[0]),
				Right: reverseTriple(R[0]),
				Bottom: [...F[0]],
				Left: [...L[0]],
			};
		case Face.D:
			return {
				Top: [...F[2]],
				Right: [...R[2]],
				Bottom: reverseTriple(B[2]),
				Left: reverseTriple(L[2]),
			};
		case Face.F:
			return { Top: [...U[2]], Right: getColumn(R, 0), Bottom: [...D[0]], Left: getColumn(L, 2) };
		case Face.B:
			return {
				Top: reverseTriple(U[0]),
				Right: getColumn(L, 0),
				Bottom: reverseTriple(D[2]),
				Left: getColumn(R, 2),
			};
		case Face.R:
			return {
				Top: reverseTriple(getColumn(U, 2)),
				Right: getColumn(B, 0),
				Bottom: getColumn(D, 2),
				Left: getColumn(F, 2),
			};
		case Face.L:
			return {
				Top: getColumn(U, 0),
				Right: getColumn(F, 0),
				Bottom: reverseTriple(getColumn(D, 0)),
				Left: getColumn(B, 2),
			};
	}
	throw new RangeError(`Invalid cube face: ${face}`);
}
