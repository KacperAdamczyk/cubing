import type { CubeSet } from "./types.js";

export function getCaseGroups(sets: readonly CubeSet[], subsetId?: string) {
	return sets.flatMap((set) =>
		set.subsets
			.filter((subset) => subset.cases.length && (!subsetId || subset.id === subsetId))
			.map((subset) => ({ set, subset })),
	);
}
