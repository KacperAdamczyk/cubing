export enum Face {
	U = "U",
	D = "D",
	F = "F",
	B = "B",
	L = "L",
	R = "R",
}

export enum Side {
	Top = "Top",
	Bottom = "Bottom",
	Left = "Left",
	Right = "Right",
}

export type Triple<T> = [T, T, T];
export type FaceGrid<T> = Triple<Triple<T>>;
export type FaceGrids<T> = Record<Face, FaceGrid<T>>;
export type AdjacentPieces<T> = Record<Side, Triple<T>>;
