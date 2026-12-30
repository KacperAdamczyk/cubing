import { prepareSet } from "./prepareSet.js";
import { readCatalog } from "./readCatalog.js";

/** Compute every diagram and verdict once, outside the browser and the Worker. */
export function getCatalog() {
	return readCatalog().map(({ sets, ...cube }) => ({ ...cube, sets: sets.map(prepareSet) }));
}
