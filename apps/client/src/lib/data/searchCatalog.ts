import catalog from "virtual:catalog";
import { filterSet } from "./filterSet.js";
import { matchesSearch } from "./matchesSearch.js";
import { normalizeSearch } from "./normalizeSearch.js";
import type { Catalog } from "./types.js";

/** Match names and IDs at any level. A matching parent includes all its children. */
export function searchCatalog(query: string): Catalog {
	const term = normalizeSearch(query);
	if (!term) return catalog;

	return catalog.flatMap((cube) => {
		if (matchesSearch(cube, term)) return [cube];
		const sets = cube.sets
			.map((set) => filterSet(set, term))
			.filter((set) => set.subsets.length > 0);
		return sets.length ? [{ ...cube, sets }] : [];
	});
}
