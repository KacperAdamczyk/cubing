import type { TrainingSearch } from "./types.js";

export const trainingSearch = (ids: readonly string[], index = 0): TrainingSearch => ({
	cases: ids.length ? ids.join(",") : undefined,
	step: index > 0 ? index + 1 : undefined,
});
