import type { Face } from "../types.js";

export type Stickers = Record<Face, Face | undefined>;
type PieceFaces = {
	CORNER: [Face, Face, Face];
	EDGE: [Face, Face];
	CENTER: [Face];
};
type PieceType = keyof PieceFaces;

export interface Piece<T extends PieceType = PieceType> {
	type: T;
	stickers: Stickers;
}

export function createPiece<T extends PieceType>(type: T, ...faces: PieceFaces[T]): Piece<T> {
	const stickers: Stickers = {
		U: undefined,
		D: undefined,
		B: undefined,
		F: undefined,
		L: undefined,
		R: undefined,
	};
	for (const face of faces) stickers[face] = face;
	return { type, stickers };
}
