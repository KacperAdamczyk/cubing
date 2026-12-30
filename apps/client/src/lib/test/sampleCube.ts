import type { Algorithm, Case, Cube, CubeSet, Subset } from "#lib/data/types.js";

// A small tree for testing traversal and counts independently of the SQLite catalog.
const algorithm: Algorithm = {
	id: "one",
	rotations: "R'",
	mnemonics: null,
	description: null,
	correct: true,
};

const ua: Case = {
	id: "Ua",
	name: "Ua",
	setup: "R",
	subsetId: "edges",
	diagram: { top: [] },
	defaultAlgorithmId: null,
	algorithms: [],
};

export const edges: Subset = {
	id: "edges",
	name: "Edges",
	setId: "PLL",
	preview: { top: [] },
	cases: [
		{
			...ua,
			id: "Ub",
			name: "Ub",
			defaultAlgorithmId: algorithm.id,
			algorithms: [algorithm, { ...algorithm, id: "two", rotations: "R R R" }],
		},
		ua,
	],
};

export const pll: CubeSet = {
	id: "PLL",
	name: "Permutation",
	cubeId: "3x3",
	viewType: "PLL",
	subsets: [
		edges,
		{
			id: "corners",
			name: "Corners",
			setId: "PLL",
			preview: null,
			cases: [{ ...ua, id: "Aa", name: "Aa", subsetId: "corners" }],
		},
	],
};

const oll: CubeSet = {
	id: "OLL",
	name: "Orientation",
	cubeId: "3x3",
	viewType: "OLL",
	subsets: [
		{
			id: "oriented",
			name: "Oriented",
			setId: "OLL",
			preview: null,
			cases: [
				{
					...ua,
					id: "Cross",
					name: "Cross",
					subsetId: "oriented",
					algorithms: [{ ...algorithm, id: "three" }],
					defaultAlgorithmId: "three",
				},
			],
		},
	],
};

export const cube: Cube = { id: "3x3", name: "3x3", sets: [oll, pll] };
