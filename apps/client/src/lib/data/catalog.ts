import { notFound } from "@tanstack/solid-router";
import type { Catalog, Cube, CubeSet } from "./types";

// Vite replaces this with the SQLite snapshot shared by both builds.
declare const __CATALOG__: Catalog;
export const catalog = __CATALOG__;

export const setSize = (set: CubeSet) =>
	set.subsets.reduce((size, subset) => size + subset.cases.length, 0);

export const cubeSize = (cube: Cube) => cube.sets.reduce((size, set) => size + setSize(set), 0);

/** A matching subset shows all its cases. Otherwise keep just the matching cases. */
export function searchCatalog(query: string): Catalog {
	const term = query.trim().toLowerCase();
	if (!term) return catalog;

	const filterSet = (set: CubeSet) => {
		const subsets = set.subsets.flatMap((subset) => {
			if (subset.name.toLowerCase().includes(term)) return [subset];
			const cases = subset.cases.filter((item) => item.name.toLowerCase().includes(term));
			return cases.length ? [{ ...subset, cases }] : [];
		});
		return { ...set, subsets };
	};

	return catalog.flatMap((cube) => {
		const sets = cube.sets.map(filterSet).filter((set) => set.subsets.length > 0);
		return sets.length ? [{ ...cube, sets }] : [];
	});
}

// Match each ID within its parent so a valid case under a different subset is still a 404.
function byId<T extends { id: string }>(items: T[], id: string) {
	const item = items.find((item) => item.id === id);
	if (!item) throw notFound();
	return item;
}

interface CubeParams {
	cubeId: string;
}

interface SetParams extends CubeParams {
	setId: string;
}

interface SubsetParams extends SetParams {
	subsetId: string;
}

export const getCube = ({ cubeId }: CubeParams) => byId(catalog, cubeId);

export function getSet(params: SetParams) {
	const cube = getCube(params);
	return { cubeName: cube.name, set: byId(cube.sets, params.setId) };
}

export function getSubset(params: SubsetParams) {
	const { cubeName, set } = getSet(params);
	return { cubeName, set, subset: byId(set.subsets, params.subsetId) };
}

export function getCase(params: SubsetParams & { caseId: string }) {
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
