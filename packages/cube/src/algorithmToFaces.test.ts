import { expect, expectTypeOf, test } from "vitest";
import { algorithmToFaces } from "./algorithmToFaces.js";
import { applyMoves } from "./applyMoves.js";
import { Color, type ColorOrientation } from "./colorSchemes.js";
import { createCube } from "./createCube.js";
import { rows } from "./test/rows.js";
import { toColoredFaceGrids } from "./toColoredFaceGrids.js";

test("an empty algorithm uses the default solved colors", () => {
	const faces = algorithmToFaces({ algorithm: "" });
	expect(faces).toEqual(toColoredFaceGrids(createCube()));
	expect(rows(faces)).toEqual({
		U: "WWW WWW WWW",
		D: "YYY YYY YYY",
		F: "GGG GGG GGG",
		B: "BBB BBB BBB",
		L: "OOO OOO OOO",
		R: "RRR RRR RRR",
	});
});

test("a scramble conserves nine stickers of each of the six colors", () => {
	const faces = algorithmToFaces({ algorithm: "R U R' U' F2 L D'" });
	const stickers = Object.values(faces).flat(2);
	for (const color of Object.values(Color)) {
		expect(stickers.filter((value) => value === color)).toHaveLength(9);
	}
});

test("yellow up and green in front put orange on the right and blue at the back", () => {
	const faces = algorithmToFaces({
		algorithm: "",
		orientation: { U: Color.Y, F: Color.G },
	});
	expect(rows(faces)).toEqual({
		U: "YYY YYY YYY",
		D: "WWW WWW WWW",
		F: "GGG GGG GGG",
		B: "BBB BBB BBB",
		L: "RRR RRR RRR",
		R: "OOO OOO OOO",
	});
});

test("all 24 orientations match the colors of the corresponding physical rotation", () => {
	const seen = new Set<string>();
	for (const tilt of ["", "x", "x'", "x2", "z", "z'"]) {
		for (const spin of ["", "y", "y'", "y2"]) {
			const faces = toColoredFaceGrids(applyMoves(tilt + spin));
			const orientation = { U: faces.U[1][1], F: faces.F[1][1] } as ColorOrientation;
			seen.add(orientation.U + orientation.F);
			expect(algorithmToFaces({ algorithm: "", orientation })).toEqual(faces);
		}
	}
	expect(seen.size).toBe(24);
});

test("rejects impossible color pairs", () => {
	const opposite = { U: Color.W, F: Color.Y } as const;
	const same = { U: Color.R, F: Color.R } as const;
	expectTypeOf(opposite).not.toExtend<ColorOrientation>();
	expectTypeOf(same).not.toExtend<ColorOrientation>();
	for (const orientation of [opposite, same]) {
		expect(() =>
			Reflect.apply(algorithmToFaces, undefined, [{ algorithm: "", orientation }]),
		).toThrow(RangeError);
	}
});
