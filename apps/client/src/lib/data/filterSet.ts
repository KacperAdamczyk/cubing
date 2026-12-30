import { matchesSearch } from "./matchesSearch.js";
import type { CubeSet } from "./types.js";

export function filterSet(set: CubeSet, normalizedTerm: string): CubeSet {
	if (matchesSearch(set, normalizedTerm)) return set;
	const subsets = set.subsets.flatMap((subset) => {
		if (matchesSearch(subset, normalizedTerm)) return [subset];
		const cases = subset.cases.filter((item) => matchesSearch(item, normalizedTerm));
		return cases.length ? [{ ...subset, cases }] : [];
	});
	return { ...set, subsets };
}
