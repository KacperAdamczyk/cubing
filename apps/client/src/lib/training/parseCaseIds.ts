import { casesById } from "./caseIndex.js";
import type { TrainingSearch } from "./types.js";

/** Keep known IDs in URL order, dropping duplicates and stale references. */
export function parseCaseIds({ cases = "" }: TrainingSearch) {
	const ids = new Set(cases.split(",").map((id) => id.trim()));
	return [...ids].filter((id) => casesById.has(id));
}
