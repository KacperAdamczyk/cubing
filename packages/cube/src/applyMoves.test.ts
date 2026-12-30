import { expect, expectTypeOf, test } from "vitest";
import { applyMoves } from "./applyMoves.js";
import { Color } from "./colorSchemes.js";
import { createCube } from "./createCube.js";
import { isCubeSolved } from "./isCubeSolved.js";

test("a move followed by its inverse restores every piece, even on a scrambled cube", () => {
	const cube = applyMoves("L B2 S U' z r");
	for (const base of "UDFBLRudfblrMSExyz") {
		expect(applyMoves(`${base} ${base}'`, cube)).toEqual(cube);
		expect(applyMoves(`${base}2 ${base}2'`, cube)).toEqual(cube);
	}
});

test("the sexy move (R U R' U') has order 6", () => {
	const sexy = ["R", "U", "R'", "U'"] as const;
	let cube = createCube();
	for (let i = 1; i <= 6; i++) {
		cube = applyMoves(sexy, cube);
		expect(isCubeSolved(cube)).toBe(i === 6);
	}
});

test("keeps the 26 visible pieces in their original order", () => {
	const { state } = createCube();
	expect(state).toHaveLength(26);
	expect(state.filter((piece) => piece.type === "CORNER")).toHaveLength(8);
	expect(state.filter((piece) => piece.type === "EDGE")).toHaveLength(12);
	expect(state.filter((piece) => piece.type === "CENTER")).toHaveLength(6);
	expect(state.map((piece) => piece.type)).toEqual(
		applyMoves("x S' y f").state.map((piece) => piece.type),
	);
});

test("does not mutate the input cube or share mutable stickers between branches", () => {
	const cube = applyMoves("x R M'");
	const before = structuredClone(cube);
	const moves = ["R", "U", "R'", "U'"] as const;
	const result = applyMoves(moves, cube);
	expect(result).toEqual(applyMoves("x R M' R U R' U'"));
	expect(cube).toEqual(before);
	for (const [i, piece] of result.state.entries()) {
		expect(piece.stickers).not.toBe(cube.state[i]!.stickers);
	}
	expect(applyMoves([], cube)).toBe(cube);
});

test("freezes the transformed cube without freezing caller-owned objects", () => {
	const orientation = { U: Color.Y, F: Color.R } as const;
	const start = createCube({ orientation });
	const result = applyMoves("R", start);
	for (const item of [orientation, start, start.state, start.orientation]) {
		expect(Object.isFrozen(item)).toBe(false);
	}
	expect(
		start.state.every((piece) => !Object.isFrozen(piece) && !Object.isFrozen(piece.stickers)),
	).toBe(true);
	for (const item of [result, result.state, result.orientation]) {
		expect(Object.isFrozen(item)).toBe(true);
	}
	expect(
		result.state.every((piece) => Object.isFrozen(piece) && Object.isFrozen(piece.stickers)),
	).toBe(true);
});

test("rejects invalid raw move lists passed by untyped callers", () => {
	const moves = ["R", "R3"] as const;
	expectTypeOf(moves).not.toExtend<Parameters<typeof applyMoves>[0]>();
	expect(() => Reflect.apply(applyMoves, undefined, [moves])).toThrow(RangeError);
});
