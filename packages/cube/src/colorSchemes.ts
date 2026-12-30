export enum Color {
	R = "R",
	G = "G",
	O = "O",
	B = "B",
	Y = "Y",
	W = "W",
}

const { W, Y, G, B, O, R } = Color;

// For each up color, walk around the cube in front, right, back, left order.
export const schemes = {
	[W]: { down: Y, sides: [G, R, B, O] },
	[Y]: { down: W, sides: [G, O, B, R] },
	[G]: { down: B, sides: [W, O, Y, R] },
	[B]: { down: G, sides: [W, R, Y, O] },
	[R]: { down: O, sides: [W, G, Y, B] },
	[O]: { down: R, sides: [W, B, Y, G] },
} as const satisfies Record<Color, { down: Color; sides: readonly [Color, Color, Color, Color] }>;

export type ColorOrientation = {
	[Up in Color]: { U: Up; F: (typeof schemes)[Up]["sides"][number] };
}[Color];
