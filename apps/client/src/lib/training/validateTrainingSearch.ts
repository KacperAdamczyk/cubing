import { firstSearchValue } from "./firstSearchValue.js";
import type { TrainingSearch } from "./types.js";

export function validateTrainingSearch(search: Record<string, unknown>): TrainingSearch {
	const cases = firstSearchValue(search.cases);
	const step = firstSearchValue(search.step);
	const position = typeof step === "string" && /^\d+$/.test(step) ? Number(step) : step;
	return {
		cases: typeof cases === "string" ? cases : undefined,
		step: typeof position === "number" && Number.isSafeInteger(position) ? position : undefined,
	};
}
