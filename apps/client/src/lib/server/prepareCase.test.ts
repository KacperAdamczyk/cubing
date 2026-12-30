import { expect, it } from "vitest";
import { diagramFor } from "#lib/cube/diagramFor.js";
import { prepareCase } from "./prepareCase.js";
import type { StoredCase } from "./readCatalog.js";

const item: StoredCase = {
	id: "pair",
	name: "Pair",
	setup: "R",
	subsetId: "pairs",
	defaultAlgorithmId: "second",
	algorithms: [
		{
			id: "first",
			name: "First",
			caseId: "pair",
			rotations: "U",
			mnemonics: null,
			description: null,
		},
		{
			id: "second",
			name: "Second",
			caseId: "pair",
			rotations: "R'",
			mnemonics: "Undo R",
			description: "Inverse",
		},
	],
};

it("puts the default first without reordering the stored algorithms", () => {
	const prepared = prepareCase(item, "PLL");
	expect(prepared.diagram).toEqual(diagramFor("R", "PLL"));
	expect(prepared.algorithms).toEqual([
		{ id: "second", rotations: "R'", mnemonics: "Undo R", description: "Inverse", correct: true },
		{ id: "first", rotations: "U", mnemonics: null, description: null, correct: false },
	]);
	expect(item.algorithms[0].id).toBe("first");
});

it("keeps the original order when no default is set", () => {
	const prepared = prepareCase({ ...item, defaultAlgorithmId: null }, "PLL");
	expect(prepared.algorithms.map((algorithm) => algorithm.id)).toEqual(["first", "second"]);
});
