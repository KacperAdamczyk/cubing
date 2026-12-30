import { expect, expectTypeOf, test } from "vitest";
import { applyMoves } from "./applyMoves.js";
import { createCube } from "./createCube.js";
import { isCubeSolved } from "./isCubeSolved.js";
import { isStageSolved } from "./isStageSolved.js";

test.each([
	{ algorithm: "x y2 z'", f2l: true, oll: true, pll: true },
	{ algorithm: "U", f2l: true, oll: true, pll: false },
	{ algorithm: "R U R' U R U2 R'", f2l: true, oll: false, pll: false },
	{ algorithm: "D", f2l: false, oll: false, pll: false },
	{ algorithm: "E", f2l: false, oll: false, pll: false },
	{ algorithm: "R", f2l: false, oll: false, pll: false },
])("checks each stage after $algorithm", ({ algorithm, f2l, oll, pll }) => {
	const cube = applyMoves(algorithm);
	expect(isStageSolved(cube, "F2L")).toBe(f2l);
	expect(isStageSolved(cube, "OLL")).toBe(oll);
	expect(isStageSolved(cube, "PLL")).toBe(pll);
	expect(isCubeSolved(cube)).toBe(pll);
});

test("rejects an unknown stage instead of treating it as OLL", () => {
	expectTypeOf(isStageSolved).parameter(1).toEqualTypeOf<"F2L" | "OLL" | "PLL">();
	expect(() => Reflect.apply(isStageSolved, undefined, [createCube(), "unknown"])).toThrow(
		RangeError,
	);
});
