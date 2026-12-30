import { expect, it } from "vitest";
import { diagramFor } from "#lib/cube/diagramFor.js";
import { prepareSet } from "./prepareSet.js";
import type { StoredSet } from "./readCatalog.js";

const set: StoredSet = {
	id: "OLL",
	name: "Orientation",
	cubeId: "3x3",
	viewType: "OLL",
	previewAlgorithm: "F",
	subsets: [
		{
			id: "edges",
			name: "Edges",
			setId: "OLL",
			previewAlgorithm: "R",
			cases: [
				{
					id: "cross",
					name: "Cross",
					setup: "L",
					subsetId: "edges",
					defaultAlgorithmId: null,
					algorithms: [],
				},
			],
		},
		{ id: "dots", name: "Dots", setId: "OLL", previewAlgorithm: "", cases: [] },
	],
};

it("uses the set's view for both subset previews and case diagrams", () => {
	const prepared = prepareSet(set);
	const [edges] = prepared.subsets;
	expect(edges.preview).toEqual(diagramFor("R", "OLL"));
	expect(edges.cases[0].diagram).toEqual(diagramFor("L", "OLL"));
	expect(prepared).not.toHaveProperty("previewAlgorithm");
	expect(edges).not.toHaveProperty("previewAlgorithm");
});

it("keeps subsets without a preview algorithm or cases", () => {
	expect(prepareSet(set).subsets[1]).toEqual({
		id: "dots",
		name: "Dots",
		setId: "OLL",
		preview: null,
		cases: [],
	});
});
