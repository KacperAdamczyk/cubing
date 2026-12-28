import { isNotFound } from "@tanstack/solid-router";
import { describe, expect, it } from "vitest";
import { getCatalog } from "#lib/server/repository.js";
import { flattenTree } from "#lib/training/selection.js";
import {
	catalog,
	cubeSize,
	getCase,
	getCube,
	getSet,
	getSubset,
	searchCatalog,
	setSize,
} from "./catalog";

const oll = { cubeId: "3x3", setId: "OLL", subsetId: "Oriented-Edges" };

describe("catalog", () => {
	it("matches the complete SQLite tree with algorithms and setup moves", () => {
		expect(catalog).toEqual(getCatalog());
		const cases = flattenTree(catalog);
		expect(cases).toHaveLength(29);
		expect(cases.every((entry) => entry.case.algorithms.length && entry.case.setup)).toBe(true);
	});

	it("returns the single 3x3 cube with its sets and cases", () => {
		expect(catalog.map((cube) => cube.id)).toEqual(["3x3"]);
		const cube = getCube(oll);
		expect(cube.sets.map((set) => set.id).sort()).toEqual(["F2L", "OLL", "PLL"]);
		expect(cubeSize(cube)).toBe(29);
		expect(cube.sets.reduce((n, set) => n + setSize(set), 0)).toBe(29);
	});

	it("filters the sidebar by subset or case name without changing the catalog", () => {
		const matches = (term: string) =>
			flattenTree(searchCatalog(term)).map(({ case: item }) => item.id);
		expect(matches("  edges ONLY ")).toEqual(["Ua", "Ub", "H", "Z"]);
		expect(matches("BRUNO")).toEqual(["OLL-22"]);
		expect(searchCatalog("unknown")).toEqual([]);
		expect(searchCatalog("  ")).toBe(catalog);
		expect(matches("")).toHaveLength(29);
	});

	it("resolves each level of the cube-rooted sidebar tree", () => {
		const { set, cubeName } = getSet(oll);
		expect(cubeName).toBe("3x3");
		expect(set.viewType).toBe("OLL");
		expect(setSize(set)).toBe(7);
		const { subset } = getSubset(oll);
		expect(subset.name).toBe("Oriented Edges");
		expect(subset.cases.every((c) => c.subsetId === subset.id)).toBe(true);
	});

	it("returns a case with its default algorithm and inherited view type", () => {
		const view = getCase({ ...oll, caseId: "OLL-21" });
		expect(view.current.defaultAlgorithmId).toBe("OLL-21__0");
		expect(view.current.algorithms.some((a) => a.id === "OLL-21__0")).toBe(true);
		expect(view.viewType).toBe("OLL");
		expect(view.subsetName).toBe("Oriented Edges");
	});

	it("computes adjacent cases without wrapping at either end", () => {
		const first = getCase({ ...oll, caseId: "OLL-21" });
		const last = getCase({ ...oll, caseId: "OLL-27" });
		expect(first.previous).toBeUndefined();
		expect(first.next?.id).toBe("OLL-22");
		expect(first.position).toBe(1);
		expect(last.previous?.id).toBe("OLL-26");
		expect(last.next).toBeUndefined();
		expect(last.position).toBe(last.total);
	});

	it.each([{ cubeId: "2x2" }, { setId: "PLL" }, { subsetId: "Edges-Only" }, { caseId: "Ua" }])(
		"rejects an inconsistent path %o",
		(change) => {
			expect(() => getCase({ ...oll, caseId: "OLL-21", ...change })).toThrow(
				expect.toSatisfy(isNotFound),
			);
		},
	);
});
