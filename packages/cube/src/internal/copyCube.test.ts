import { expect, test } from "vitest";
import { Color } from "../colorSchemes.js";
import { createCube } from "../createCube.js";
import { Face } from "../types.js";
import { copyCube } from "./copyCube.js";

test("the working copy can change its orientation and stickers independently", () => {
	const original = createCube();
	const copy = copyCube(original);
	expect(copy).toEqual(original);

	copy.orientation.F = Color.R;
	copy.state[0].stickers.U = Face.B;
	expect(original.orientation.F).toBe(Color.G);
	expect(original.state[0].stickers.U).toBe(Face.U);
});
