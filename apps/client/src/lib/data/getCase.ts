import { byId } from "./byId.js";
import { getSubset } from "./getSubset.js";
import type { CaseParams } from "./types.js";

export function getCase(params: CaseParams) {
	const { set, subset } = getSubset(params);
	const current = byId(subset.cases, params.caseId);
	const index = subset.cases.indexOf(current);
	return {
		viewType: set.viewType,
		subsetName: subset.name,
		current,
		position: index + 1,
		total: subset.cases.length,
		previous: index > 0 ? subset.cases[index - 1] : undefined,
		next: subset.cases.at(index + 1),
	};
}
