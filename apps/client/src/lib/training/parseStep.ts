import type { TrainingSearch } from "./types.js";

/** Convert a one-based URL step to a valid zero-based index. */
export const parseStep = ({ step = 1 }: TrainingSearch, total: number) =>
	Math.max(0, Math.min(step - 1, total - 1));
