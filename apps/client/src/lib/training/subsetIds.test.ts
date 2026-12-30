import { expect, it } from "vitest";
import { edges } from "#lib/test/sampleCube.js";
import { subsetIds } from "./subsetIds.js";

it("keeps the subset's case order", () => {
	expect(subsetIds(edges)).toEqual(["Ub", "Ua"]);
});

it("handles an empty subset", () => {
	expect(subsetIds({ ...edges, cases: [] })).toEqual([]);
});
