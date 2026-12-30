import { Color, type FaceGrid } from "cube";
import type { Sticker } from "./types.js";

export function f2lFace(face: FaceGrid<Color>): Sticker[] {
	return face
		.flat()
		.map((color) => (color === Color.Y || color === Color.B || color === Color.O ? "-" : color));
}
