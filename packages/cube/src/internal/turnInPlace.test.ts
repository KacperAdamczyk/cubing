import { expect, test } from "vitest";
import { applyMoves } from "../applyMoves.js";
import { createCube } from "../createCube.js";
import type { Move } from "../moveTokens.js";
import { mockStickers } from "../test/mockStickers.js";
import { turnInPlace } from "./turnInPlace.js";

// Each cycle names the four positions visited in order. Letters track the
// individual stickers, e.g. UBL -> URB sends the B sticker to R and L to B.
const cycles = [
	["U", ["UBL", "URB", "UFR", "ULF"], ["UB", "UR", "UF", "UL"]],
	["D", ["DBL", "DLF", "DFR", "DRB"], ["DB", "DL", "DF", "DR"]],
	["R", ["RUB", "RBD", "RDF", "RFU"], ["RU", "RB", "RD", "RF"]],
	["L", ["LUF", "LFD", "LDB", "LBU"], ["LU", "LF", "LD", "LB"]],
	["F", ["FUL", "FRU", "FDR", "FLD"], ["FU", "FR", "FD", "FL"]],
	["B", ["BUR", "BLU", "BDL", "BRD"], ["BU", "BL", "BD", "BR"]],
	["M", ["UB", "FU", "DF", "BD"], ["U", "F", "D", "B"]],
	["E", ["FL", "RF", "BR", "LB"], ["F", "R", "B", "L"]],
	["S", ["UL", "RU", "DR", "LD"], ["U", "R", "D", "L"]],
] as const;

const quarterTurns = [
	["", 1],
	["'", 3],
	["2", 2],
	["2'", 2],
] as const;

const solvedSlots = createCube().state.map(({ stickers }) =>
	Object.values(stickers).filter(Boolean).toSorted().join(""),
);

for (const [base, ...groups] of cycles) {
	for (const [suffix, offset] of quarterTurns) {
		const move: Move = `${base}${suffix}`;
		test(`${move} moves exactly the expected pieces and stickers`, () => {
			const expected = createCube();
			for (const group of groups) {
				for (const [i, from] of group.entries()) {
					const to = group[(i + offset) % 4]!;
					const index = solvedSlots.indexOf([...from].toSorted().join(""));
					const stickers = Object.fromEntries([...to].map((face, j) => [face, from[j]]));
					expected.state[index]!.stickers = mockStickers(stickers);
				}
			}
			const actual = createCube();
			turnInPlace(actual.state, move);
			expect(actual).toEqual(expected);
			expect(applyMoves([move])).toEqual(expected);
		});
	}
}

const combinations = [
	["u", "U E'"],
	["d", "D E"],
	["l", "L M"],
	["r", "R M'"],
	["f", "F S"],
	["b", "B S'"],
	["x", "R M' L'"],
	["y", "U E' D'"],
	["z", "F S B'"],
] as const;

for (const [base, equivalent] of combinations) {
	for (const [suffix, times] of quarterTurns) {
		const move: Move = `${base}${suffix}`;
		test(`${move} agrees with the equivalent layer turns on a scrambled cube`, () => {
			const cube = applyMoves("R U' F2 x L D B2");
			expect(applyMoves([move], cube)).toEqual(applyMoves(equivalent.repeat(times), cube));
		});
	}
}
