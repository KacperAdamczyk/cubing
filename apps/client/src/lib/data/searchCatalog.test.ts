import catalog from "virtual:catalog";
import { expect, it } from "vitest";
import { cubeEntries } from "./cubeEntries.js";
import { searchCatalog } from "./searchCatalog.js";

it("filters the sidebar by names and IDs without changing the catalog", () => {
	const matches = (term: string) =>
		searchCatalog(term)
			.flatMap(cubeEntries)
			.map(({ case: item }) => item.id);
	expect(matches("  edges ONLY ")).toEqual(["Ua", "Ub", "H", "Z"]);
	expect(matches("BRUNO")).toEqual(["OLL-22"]);
	expect(matches("oll 21")).toEqual(["OLL-21"]);
	expect(matches("OLL-22")).toEqual(["OLL-22"]);
	expect(matches("PLL")).toHaveLength(21);
	expect(matches("3×3")).toHaveLength(29);
	expect(searchCatalog("unknown")).toEqual([]);
	expect(searchCatalog("  ")).toBe(catalog);
	expect(matches("")).toHaveLength(29);
});

it("keeps the path to a matching case and prunes unrelated branches", () => {
	const [cube] = searchCatalog("oll-21");
	expect(cube.sets.map((set) => set.id)).toEqual(["OLL"]);
	const { subsets } = cube.sets[0];
	expect(subsets.map((subset) => subset.id)).toEqual(["Oriented-Edges"]);
	expect(subsets[0].cases.map((item) => item.name)).toEqual(["Cross"]);
});
