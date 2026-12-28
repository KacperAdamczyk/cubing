import { defaultParseSearch } from "@tanstack/solid-router";
import { describe, expect, it } from "vitest";
import type { Cube } from "#lib/data/types.js";
import {
	flattenTree,
	parseCaseIds,
	parseStep,
	resolveEntries,
	stringifySearch,
	toggleIds,
	trainingSearch,
	validateTrainingSearch,
} from "./selection";

const tree: Cube[] = [
	{
		id: "3x3",
		name: "3x3",
		sets: [
			{
				id: "PLL",
				name: "PLL",
				previewAlgorithm: "",
				cubeId: "3x3",
				viewType: "PLL",
				subsets: [
					{
						id: "Edges-Only",
						name: "Edges Only",
						previewAlgorithm: "",
						setId: "PLL",
						cases: [
							{
								id: "Ua",
								name: "Ua",
								setup: "",
								subsetId: "Edges-Only",
								defaultAlgorithmId: null,
								algorithms: [],
							},
							{
								id: "Ub",
								name: "Ub",
								setup: "",
								subsetId: "Edges-Only",
								defaultAlgorithmId: null,
								algorithms: [],
							},
						],
					},
					{
						id: "Corners-Only",
						name: "Corners Only",
						previewAlgorithm: "",
						setId: "PLL",
						cases: [
							{
								id: "Aa",
								name: "Aa",
								setup: "",
								subsetId: "Corners-Only",
								defaultAlgorithmId: null,
								algorithms: [],
							},
						],
					},
				],
			},
		],
	},
];

const parse = (query: string) => validateTrainingSearch(defaultParseSearch(query));

describe("parseCaseIds", () => {
	it("reads an ordered, de-duplicated list and ignores blanks", () => {
		expect(parseCaseIds(parse("cases=Ub,Ua,,Ub, Aa"))).toEqual(["Ub", "Ua", "Aa"]);
	});

	it("is empty when the param is missing", () => {
		expect(parseCaseIds(parse(""))).toEqual([]);
	});
});

describe("parseStep", () => {
	it("converts the 1-based step to a clamped 0-based index", () => {
		expect(parseStep(parse("step=2"), 3)).toBe(1);
		expect(parseStep(parse("step=9"), 3)).toBe(2);
		expect(parseStep(parse("step=0"), 3)).toBe(0);
		expect(parseStep(parse("step=nope"), 3)).toBe(0);
		expect(parseStep(parse(""), 3)).toBe(0);
		expect(parseStep(parse("step=2"), 0)).toBe(0);
	});
});

describe("trainingSearch", () => {
	it("keeps commas readable and omits an empty selection / first step", () => {
		expect(stringifySearch(trainingSearch(["Ua", "Ub"]))).toBe("?cases=Ua,Ub");
		expect(stringifySearch(trainingSearch([]))).toBe("");
		expect(stringifySearch(trainingSearch(["Ua"], 0))).toBe("?cases=Ua");
		expect(stringifySearch(trainingSearch(["Ua", "Ub"], 1))).toBe("?cases=Ua,Ub&step=2");
	});

	it("round-trips through the router's search parser", () => {
		const search = parse(stringifySearch(trainingSearch(["F2L-6-FR", "OLL-21"], 1)));
		expect(parseCaseIds(search)).toEqual(["F2L-6-FR", "OLL-21"]);
		expect(parseStep(search, 2)).toBe(1);
	});

	it("accepts encoded separators, repeated keys and invalid inputs", () => {
		const query = parse("?cases=Ub%2CUa&cases=Aa&step=2&step=3");
		expect(parseCaseIds(query)).toEqual(["Ub", "Ua"]);
		expect(parseStep(query, 3)).toBe(1);
		expect(parseCaseIds(parse("?cases=%7B%7D"))).toEqual([]);
		expect(parseStep(parse("?step=true"), 3)).toBe(0);
	});
});

describe("flattenTree / resolveEntries", () => {
	const entries = flattenTree(tree);

	it("flattens in tree order with ancestors attached", () => {
		expect(entries.map((e) => e.case.id)).toEqual(["Ua", "Ub", "Aa"]);
		expect(entries[2].subset.id).toBe("Corners-Only");
		expect(entries[2].set.viewType).toBe("PLL");
		expect(entries[2].cube.id).toBe("3x3");
	});

	it("resolves ids in URL order and drops unknown ones", () => {
		expect(resolveEntries(entries, ["Aa", "nope", "Ua"]).map((e) => e.case.id)).toEqual([
			"Aa",
			"Ua",
		]);
	});
});

describe("toggleIds", () => {
	const order = ["Ua", "Ub", "Aa"];

	it("adds a group and returns the selection in tree order", () => {
		expect(toggleIds(order, new Set(["Aa"]), ["Ub", "Ua"], true)).toEqual(["Ua", "Ub", "Aa"]);
	});

	it("removes a group", () => {
		expect(toggleIds(order, new Set(["Ua", "Ub", "Aa"]), ["Ua", "Ub"], false)).toEqual(["Aa"]);
	});
});
