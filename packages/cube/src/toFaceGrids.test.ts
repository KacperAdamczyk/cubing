import { expect, test } from "vitest";
import { applyMoves } from "./applyMoves.js";
import { createCube } from "./createCube.js";
import { rows } from "./test/rows.js";
import { toFaceGrids } from "./toFaceGrids.js";

test("the original face of each sticker is visible on a solved cube", () => {
	expect(rows(toFaceGrids(createCube()))).toEqual({
		U: "UUU UUU UUU",
		D: "DDD DDD DDD",
		F: "FFF FFF FFF",
		B: "BBB BBB BBB",
		L: "LLL LLL LLL",
		R: "RRR RRR RRR",
	});
});

test("R turns the right column and the opposite column on the back", () => {
	expect(rows(toFaceGrids(applyMoves("R")))).toEqual({
		U: "UUF UUF UUF",
		D: "DDB DDB DDB",
		F: "FFD FFD FFD",
		B: "UBB UBB UBB",
		L: "LLL LLL LLL",
		R: "RRR RRR RRR",
	});
});

test("M moves the middle columns, including their centers", () => {
	expect(rows(toFaceGrids(applyMoves("M")))).toEqual({
		U: "UBU UBU UBU",
		D: "DFD DFD DFD",
		F: "FUF FUF FUF",
		B: "BDB BDB BDB",
		L: "LLL LLL LLL",
		R: "RRR RRR RRR",
	});
});

test("a missing piece reports the affected face and slot", () => {
	const cube = createCube();
	cube.state[0].stickers.U = undefined;
	expect(() => toFaceGrids(cube)).toThrow("Missing sticker on face U at BLU");
});
