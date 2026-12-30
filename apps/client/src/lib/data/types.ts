import type { getCatalog } from "#lib/server/getCatalog.js";

// Derive the public data shape without importing the Bun database at runtime.
export type Catalog = ReturnType<typeof getCatalog>;
export type Cube = Catalog[number];
export type CubeSet = Cube["sets"][number];
export type ViewType = CubeSet["viewType"];
export type Subset = CubeSet["subsets"][number];
export type Case = Subset["cases"][number];
export type Algorithm = Case["algorithms"][number];

/** One case with its ancestors in the catalog. */
export interface CatalogEntry {
	cube: Cube;
	set: CubeSet;
	subset: Subset;
	case: Case;
}

export interface CubeParams {
	cubeId: string;
}

export interface SetParams extends CubeParams {
	setId: string;
}

export interface SubsetParams extends SetParams {
	subsetId: string;
}

export interface CaseParams extends SubsetParams {
	caseId: string;
}
