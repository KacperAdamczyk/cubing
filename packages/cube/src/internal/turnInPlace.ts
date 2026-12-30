import { isMove } from "../isMove.js";
import type { Move, MoveBase } from "../moveTokens.js";
import { Face } from "../types.js";
import type { CubeState } from "./createCubeState.js";
import type { Stickers } from "./createPiece.js";

const { U, D, B, F, L, R } = Face;

// Clockwise sticker cycles as seen looking straight at the named face.
const cycles = {
	U: [B, R, F, L],
	D: [B, L, F, R],
	R: [U, B, D, F],
	L: [U, F, D, B],
	F: [U, R, D, L],
	B: [U, L, D, R],
} as const;

type Turn = [direction: Face, includes: (stickers: Stickers) => boolean];

// A slice excludes both outer layers. A wide turn excludes only the opposite
// layer. The directions of M, E and S follow L, D and F respectively.
const turns: Record<MoveBase, Turn> = {
	U: [U, (s) => !!s.U],
	D: [D, (s) => !!s.D],
	E: [D, (s) => !s.U && !s.D],
	u: [U, (s) => !s.D],
	d: [D, (s) => !s.U],
	y: [U, () => true],

	R: [R, (s) => !!s.R],
	L: [L, (s) => !!s.L],
	M: [L, (s) => !s.R && !s.L],
	r: [R, (s) => !s.L],
	l: [L, (s) => !s.R],
	x: [R, () => true],

	F: [F, (s) => !!s.F],
	B: [B, (s) => !!s.B],
	S: [F, (s) => !s.F && !s.B],
	f: [F, (s) => !s.B],
	b: [B, (s) => !s.F],
	z: [F, () => true],
};

/** Only called on private working state owned by applyMoves. */
export function turnInPlace(state: CubeState, move: Move): void {
	if (!isMove(move)) throw new RangeError(`Invalid cube move: ${move}`);
	const [direction, includes] = turns[move[0] as MoveBase];
	const [a, b, c, d] = cycles[direction];
	for (const { stickers: s } of state) {
		if (!includes(s)) continue;

		if (move[1] === "2") {
			[s[a], s[b], s[c], s[d]] = [s[c], s[d], s[a], s[b]];
		} else if (move[1] === "'") {
			[s[a], s[b], s[c], s[d]] = [s[b], s[c], s[d], s[a]];
		} else {
			[s[a], s[b], s[c], s[d]] = [s[d], s[a], s[b], s[c]];
		}
	}
}
