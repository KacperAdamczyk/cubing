import { expect, test } from "vitest";
import { applyMoves } from "./applyMoves.js";
import { createCube } from "./createCube.js";
import { isCubeSolved } from "./isCubeSolved.js";
import { Face } from "./types.js";

test("a fresh cube is solved", () => {
	expect(isCubeSolved(createCube())).toBe(true);
});

test("rotating a solved cube preserves the solution", () => {
	expect(isCubeSolved(applyMoves("x y2 z'"))).toBe(true);
});

test("a single quarter turn does not leave the cube solved", () => {
	expect(isCubeSolved(applyMoves(["R"], createCube()))).toBe(false);
});

test("a solved cube requires six distinct faces", () => {
	const cube = createCube();
	for (const { stickers } of cube.state) {
		if (stickers.U) stickers.U = Face.D;
	}
	expect(isCubeSolved(cube)).toBe(false);
});
