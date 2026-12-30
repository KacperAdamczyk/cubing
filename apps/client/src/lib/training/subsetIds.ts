import type { Subset } from "#lib/data/types.js";

export const subsetIds = (subset: Subset) => subset.cases.map((c) => c.id);
