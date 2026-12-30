import { expect, test } from "vitest";
import { algorithmToFaces } from "./algorithmToFaces.js";
import { applyMoves } from "./applyMoves.js";
import { Color } from "./colorSchemes.js";
import { createCube } from "./createCube.js";
import { mockStickers } from "./test/mockStickers.js";
import { rows } from "./test/rows.js";
import { toColoredFaceGrids } from "./toColoredFaceGrids.js";
import { toFaceGrids } from "./toFaceGrids.js";
import { Face } from "./types.js";

test("defaults to the orientation stored on the cube", () => {
	const cube = createCube({ orientation: { U: Color.G, F: Color.W } });
	const faces = toColoredFaceGrids(cube);
	expect(faces.U[1][1]).toBe(Color.G);
	expect(faces.F[1][1]).toBe(Color.W);
	expect(faces.R[1][1]).toBe(Color.O);
});

test("recolors a cube for another diagram without changing its orientation", () => {
	const algorithm = "R U F' y2";
	const cube = applyMoves(algorithm);
	const orientation = { U: Color.Y, F: Color.R } as const;
	expect(toColoredFaceGrids(cube, orientation)).toEqual(
		algorithmToFaces({ algorithm, orientation }),
	);
	expect(toColoredFaceGrids(cube)).toEqual(algorithmToFaces({ algorithm }));
	expect(cube.orientation).toEqual({ U: Color.W, F: Color.G });
});

test("both projections find pieces by sticker position after swapping two corners", () => {
	const cube = createCube();
	cube.state[0].stickers = mockStickers({ B: Face.B, R: Face.U, U: Face.L });
	cube.state[2].stickers = mockStickers({ B: Face.B, U: Face.R, L: Face.U });
	expect(rows(toFaceGrids(cube))).toEqual({
		U: "RUL UUU UUU",
		D: "DDD DDD DDD",
		F: "FFF FFF FFF",
		B: "BBB BBB BBB",
		L: "ULL LLL LLL",
		R: "RRU RRR RRR",
	});
	expect(rows(toColoredFaceGrids(cube))).toEqual({
		U: "RWO WWW WWW",
		D: "YYY YYY YYY",
		F: "GGG GGG GGG",
		B: "BBB BBB BBB",
		L: "WOO OOO OOO",
		R: "RRW RRR RRR",
	});
});
