import { byId } from "./byId.js";
import { getSet } from "./getSet.js";
import type { SubsetParams } from "./types.js";

export function getSubset(params: SubsetParams) {
	const { cubeName, set } = getSet(params);
	return { cubeName, set, subset: byId(set.subsets, params.subsetId) };
}
