import { isMove } from "./isMove.js";
import { bases, faces, type Move } from "./moveTokens.js";

export interface ParseOptions {
	/** Reject unknown notation, empty groups and mismatched brackets with a SyntaxError. */
	strict?: boolean;
}

// Consume one move or one unexpected character so strict mode never skips input.
const tokens = new RegExp(`(?:[${faces.join("")}]w|[${bases.join("")}])(?:2'?|'2?)?|\\S`, "g");

/** Parse compact or spaced notation. Parentheses and brackets group moves for display. */
export function movesFromString(algorithm: string, { strict = false }: ParseOptions = {}): Move[] {
	const result: Move[] = [];
	const groups: { closing: string; start: number }[] = [];
	const normalized = algorithm.replace(/[′’]/g, "'");
	for (const { 0: token, index } of normalized.matchAll(tokens)) {
		const move = token[1] === "w" ? token[0]!.toLowerCase() + token.slice(2) : token;
		const canonical = move.replace("'2", "2'");
		if (isMove(canonical)) {
			result.push(canonical);
			continue;
		}
		if (!strict) continue;

		if (token === "(" || token === "[") {
			groups.push({ closing: token === "(" ? ")" : "]", start: result.length });
			continue;
		}
		const group = groups.pop();
		if (!group || token !== group.closing) {
			throw new SyntaxError(`Unexpected "${token}" at position ${index + 1}`);
		}
		if (group.start === result.length) {
			throw new SyntaxError(`Empty group at position ${index + 1}`);
		}
	}
	const unclosed = groups.at(-1);
	if (unclosed) throw new SyntaxError(`Expected "${unclosed.closing}" at end of algorithm`);
	return result;
}
