import type { CubeSet } from "./types.js";

export const setSize = (set: CubeSet) =>
	set.subsets.reduce((size, subset) => size + subset.cases.length, 0);
