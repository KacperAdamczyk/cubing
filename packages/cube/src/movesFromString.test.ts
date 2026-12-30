import { expect, test } from "vitest";
import { isMove } from "./isMove.js";
import { movesFromString } from "./movesFromString.js";
import type { Move } from "./moveTokens.js";

test("round-trips all 72 canonical tokens in spaced and compact notation", () => {
	const tokens = [..."UDFBLRudfblrMSExyz"].flatMap((base) => [
		base,
		`${base}'`,
		`${base}2`,
		`${base}2'`,
	]);
	const expected = tokens.filter(isMove);
	expect(expected).toHaveLength(72);
	expect(movesFromString(tokens.join(" "))).toEqual(expected);
	expect(movesFromString(tokens.join(""), { strict: true })).toEqual(expected);
});

test("supports triggers, bracketed adjustments, whitespace and compact moves", () => {
	const expected: Move[] = ["F", "R", "U", "R'", "U'", "F'", "U2"];
	expect(movesFromString(" F (RUR'U')\n F'\t[U2] ", { strict: true })).toEqual(expected);
});

test("normalizes wide-turn aliases, typographic primes and half turns", () => {
	expect(movesFromString("RwUw' Lw2’ Fw′2 Dw2 Bw R'2 M′ U’", { strict: true })).toEqual([
		"r",
		"u'",
		"l2'",
		"f2'",
		"d2",
		"b",
		"R2'",
		"M'",
		"U'",
	]);
});

test("keeps the original tolerant behavior when extracting moves", () => {
	expect(movesFromString("F (R U R' U') W F' f Z G' (R U R' U') f' x")).toEqual([
		"F",
		"R",
		"U",
		"R'",
		"U'",
		"F'",
		"f",
		"R",
		"U",
		"R'",
		"U'",
		"f'",
		"x",
	]);
	expect(movesFromString("")).toEqual([]);
});

test.each(["Q", "R U3", "R2''", "R )", "(U", "[R)", "([U)]", "()", "[ ]", "(R U)2", "[R,U]"])(
	"strict parsing rejects %j",
	(algorithm) => {
		expect(() => movesFromString(algorithm, { strict: true })).toThrow(SyntaxError);
	},
);

test("reports the original position after normalizing notation", () => {
	expect(() => movesFromString("Rw’ Q", { strict: true })).toThrow('Unexpected "Q" at position 5');
});

test("accepts nested display groups without changing the order of moves", () => {
	expect(movesFromString("[(U R') U2]", { strict: true })).toEqual(["U", "R'", "U2"]);
});
