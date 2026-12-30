import { normalizeSearch } from "./normalizeSearch.js";

/** The caller normalizes the query once for the whole catalog. */
export function matchesSearch(item: { id: string; name: string }, normalizedTerm: string) {
	return (
		normalizeSearch(item.name).includes(normalizedTerm) ||
		normalizeSearch(item.id).includes(normalizedTerm)
	);
}
