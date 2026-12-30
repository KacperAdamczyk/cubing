import { expect, expectTypeOf, test } from "vitest";
import { mockStickers } from "../test/mockStickers.js";
import { Face } from "../types.js";
import { createPiece } from "./createPiece.js";

test("a corner, edge and center expose only their own stickers", () => {
	const corner = createPiece("CORNER", Face.U, Face.F, Face.R);
	const edge = createPiece("EDGE", Face.D, Face.L);
	const center = createPiece("CENTER", Face.B);

	expectTypeOf(corner.type).toEqualTypeOf<"CORNER">();
	expect(corner.stickers).toStrictEqual(mockStickers({ U: Face.U, F: Face.F, R: Face.R }));
	expect(edge.stickers).toStrictEqual(mockStickers({ D: Face.D, L: Face.L }));
	expect(center.stickers).toStrictEqual(mockStickers({ B: Face.B }));
});
