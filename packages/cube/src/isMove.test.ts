import { expect, expectTypeOf, test } from "vitest";
import { isMove } from "./isMove.js";
import type { Move } from "./moveTokens.js";

test("narrows a canonical move to the Move type", () => {
	expectTypeOf(isMove).guards.toEqualTypeOf<Move>();
	for (const value of ["U", "x'", "M2", "r2'"]) {
		expect(isMove(value)).toBe(true);
	}
});

test.each(["", "R U", "U3", "R’", "R'2", "Rw", "U2''", "Z"])(
	"%j is not a canonical move",
	(input) => {
		expect(isMove(input)).toBe(false);
	},
);

test("rejects non-string input without coercion", () => {
	for (const value of [undefined, null, 2, ["R"], { toString: () => "R" }]) {
		expect(isMove(value)).toBe(false);
	}
});
