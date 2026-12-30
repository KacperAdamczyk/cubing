import catalog from "virtual:catalog";
import { describe, expect, it } from "vitest";
import { getBreadcrumbs } from "./getBreadcrumbs.js";

const home = { name: "Algorithms", link: { to: "/" } };

describe("getBreadcrumbs", () => {
	it("always starts with the Algorithms root", () => {
		expect(getBreadcrumbs(catalog, {}, "/")).toEqual([home]);
	});

	it("builds nested crumbs for cube/set/subset/case", () => {
		const params = { cubeId: "3x3", setId: "OLL", subsetId: "Oriented-Edges", caseId: "OLL-21" };
		expect(getBreadcrumbs(catalog, params, "/3x3/OLL/Oriented-Edges/OLL-21")).toEqual([
			home,
			{ name: "3x3", link: { to: "/$cubeId", params: { cubeId: "3x3" } } },
			{ name: "OLL", link: { to: "/$cubeId/$setId", params: { cubeId: "3x3", setId: "OLL" } } },
			{
				name: "Oriented Edges",
				link: {
					to: "/$cubeId/$setId/$subsetId",
					params: { cubeId: "3x3", setId: "OLL", subsetId: "Oriented-Edges" },
				},
			},
			{ name: "Cross", link: { to: "/$cubeId/$setId/$subsetId/$caseId", params } },
		]);
	});

	it("keeps the selection query on training crumbs", () => {
		const training = { name: "Training", link: { to: "/train", search: true } };
		expect(getBreadcrumbs(catalog, {}, "/train")).toEqual([home, training]);
		expect(getBreadcrumbs(catalog, {}, "/train/session")).toEqual([
			home,
			training,
			{ name: "Session", link: { to: "/train/session", search: true } },
		]);
	});

	it("stops at the last matching ancestor", () => {
		expect(getBreadcrumbs(catalog, { cubeId: "3x3", setId: "missing" }, "/3x3/missing")).toEqual([
			home,
			{ name: "3x3", link: { to: "/$cubeId", params: { cubeId: "3x3" } } },
		]);
	});
});
