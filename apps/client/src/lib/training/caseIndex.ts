import catalog from "virtual:catalog";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import type { CatalogEntry } from "#lib/data/types.js";

// Case IDs are primary keys. Build one index for the picker and session.
export const casesById: ReadonlyMap<string, CatalogEntry> = new Map(
	catalog.flatMap(cubeEntries).map((entry) => [entry.case.id, entry]),
);
export const caseIds: readonly string[] = [...casesById.keys()];
