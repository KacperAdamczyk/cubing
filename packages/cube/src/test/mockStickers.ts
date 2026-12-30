import type { Stickers } from "../internal/createPiece.js";

export const mockStickers = (stickers: Partial<Stickers>): Stickers => ({
	U: undefined,
	B: undefined,
	L: undefined,
	R: undefined,
	F: undefined,
	D: undefined,
	...stickers,
});
