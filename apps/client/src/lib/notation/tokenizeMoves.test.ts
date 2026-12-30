import { expect, it } from "vitest";
import { tokenizeMoves } from "./tokenizeMoves.js";

it("separates moves from delimiters without losing spaces, primes or turn counts", () => {
	const text = "y'  (Rw U2 R') [U]";
	const tokens = tokenizeMoves(text);
	expect(tokens).toEqual(["y'", "  ", "(", "Rw", " ", "U2", " ", "R'", ")", " ", "[", "U", "]"]);
	expect(tokens.join("")).toBe(text);
});

it("returns no tokens for empty text", () => {
	expect(tokenizeMoves("")).toEqual([]);
});
