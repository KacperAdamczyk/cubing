import { expect, it } from "vitest";
import { readCatalog } from "./readCatalog.js";

it("loads nested SQLite rows down to the algorithms", () => {
	const [cube] = readCatalog();
	const [set] = cube.sets;
	const [subset] = set.subsets;
	const [item] = subset.cases;

	expect(set.cubeId).toBe(cube.id);
	expect(subset).toMatchObject({ setId: set.id, previewAlgorithm: expect.any(String) });
	expect(item.subsetId).toBe(subset.id);
	expect(item.algorithms[0]).toMatchObject({ caseId: item.id, rotations: expect.any(String) });
});
