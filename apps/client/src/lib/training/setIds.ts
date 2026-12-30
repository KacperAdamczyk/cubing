import type { CubeSet } from "#lib/data/types.js";
import { subsetIds } from "./subsetIds.js";

export const setIds = (set: CubeSet) => set.subsets.flatMap(subsetIds);
