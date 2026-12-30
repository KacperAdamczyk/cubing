import { Color, type FaceGrid } from "cube";
import { expect, it } from "vitest";
import { f2lFace } from "./f2lFace.js";

it("keeps white, green and red stickers in reading order and masks the other colors", () => {
	const face: FaceGrid<Color> = [
		[Color.W, Color.B, Color.G],
		[Color.Y, Color.R, Color.O],
		[Color.G, Color.W, Color.R],
	];

	expect(f2lFace(face)).toEqual(["W", "-", "G", "-", "R", "-", "G", "W", "R"]);
	expect(face[0][1]).toBe(Color.B);
});
