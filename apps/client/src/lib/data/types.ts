import type { getCatalog } from "#lib/server/repository.js";

// Derive the public data shape without importing the Bun database at runtime.
export type Catalog = ReturnType<typeof getCatalog>;
export type Cube = Catalog[number];
export type CubeSet = Cube["sets"][number];
export type ViewType = CubeSet["viewType"];
export type Subset = CubeSet["subsets"][number];
export type Case = Subset["cases"][number];
export type Algorithm = Case["algorithms"][number];

/** One trainable case with its ancestors, flattened out of the catalog. */
export interface TrainingEntry {
	cube: Cube;
	set: CubeSet;
	subset: Subset;
	case: Case;
}
