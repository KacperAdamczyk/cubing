import { bases, type Move, suffixes } from "./moveTokens.js";

const moves = new Set<string>(bases.flatMap((base) => suffixes.map((suffix) => base + suffix)));

/** Whether a string is one canonical move, ready to use in a move list. */
export function isMove(value: unknown): value is Move {
	return typeof value === "string" && moves.has(value);
}
