import type { CatalogEntry } from "./types.js";

export const algorithmCount = (entries: readonly CatalogEntry[]) =>
	entries.reduce((total, entry) => total + entry.case.algorithms.length, 0);
