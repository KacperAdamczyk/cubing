import type { CatalogEntry, Cube } from "./types.js";

/** Keep the catalog order and the ancestors needed to label each case. */
export const cubeEntries = (cube: Cube): CatalogEntry[] =>
	cube.sets.flatMap((set) =>
		set.subsets.flatMap((subset) =>
			subset.cases.map((item) => ({ cube, set, subset, case: item })),
		),
	);
