import type { Cube } from "../createCube.js";
import { Face, type FaceGrids } from "../types.js";
import type { Stickers } from "./createPiece.js";

// Each slot is named by its outward faces in alphabetical order. Rows are
// read top to bottom when looking straight at that face.
const slots: FaceGrids<string> = {
	U: [
		["BLU", "BU", "BRU"],
		["LU", "U", "RU"],
		["FLU", "FU", "FRU"],
	],
	D: [
		["DFL", "DF", "DFR"],
		["DL", "D", "DR"],
		["BDL", "BD", "BDR"],
	],
	F: [
		["FLU", "FU", "FRU"],
		["FL", "F", "FR"],
		["DFL", "DF", "DFR"],
	],
	B: [
		["BRU", "BU", "BLU"],
		["BR", "B", "BL"],
		["BDR", "BD", "BDL"],
	],
	L: [
		["BLU", "LU", "FLU"],
		["BL", "L", "FL"],
		["BDL", "DL", "DFL"],
	],
	R: [
		["FRU", "RU", "BRU"],
		["FR", "R", "BR"],
		["DFR", "DR", "BDR"],
	],
};

const faces = Object.values(Face);
const alphabetical = faces.toSorted();

export function projectFaceGrids<T>({ state }: Cube, values: Record<Face, T>): FaceGrids<T> {
	const pieces = new Map<string, Stickers>();
	for (const { stickers } of state) {
		let slot = "";
		for (const face of alphabetical) {
			if (stickers[face]) slot += face;
		}
		pieces.set(slot, stickers);
	}

	return Object.fromEntries(
		faces.map((face) => [
			face,
			slots[face].map((row) =>
				row.map((slot) => {
					const sticker = pieces.get(slot)?.[face];
					if (!sticker) throw new Error(`Missing sticker on face ${face} at ${slot}`);
					return values[sticker];
				}),
			),
		]),
	) as FaceGrids<T>;
}
