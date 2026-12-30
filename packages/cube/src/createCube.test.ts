import { expect, test } from "vitest";
import { Color } from "./colorSchemes.js";
import { type Cube, createCube } from "./createCube.js";

test("creates a cube", () => {
	const cube = createCube();

	expect(cube).toEqual({
		orientation: {
			U: Color.W,
			F: Color.G,
		},
		state: expect.any(Array),
	} satisfies Cube);
});

test("fresh cubes have independent state and orientation", () => {
	const cube = createCube();
	const other = createCube();
	expect(cube.state[0].stickers).not.toBe(other.state[0].stickers);
	expect(cube.orientation).not.toBe(other.orientation);
	const orientation = { U: Color.Y, F: Color.R } as const;
	expect(createCube({ orientation }).orientation).not.toBe(orientation);
});

test("starts in the requested orientation", () => {
	const orientation = { U: Color.Y, F: Color.G } as const;
	expect(createCube({ orientation }).orientation).toEqual(orientation);
});
