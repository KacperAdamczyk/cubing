import { linkOptions } from "@tanstack/solid-router";
import type { Catalog } from "./types";

interface Params {
	cubeId?: string;
	setId?: string;
	subsetId?: string;
	caseId?: string;
}

export function getBreadcrumbs(tree: Catalog, params: Params, pathname: string) {
	const home = { name: "Algorithms", link: linkOptions({ to: "/" }) };
	// Preserve the session search when following the parent link back to the picker.
	if (pathname === "/train" || pathname === "/train/session") {
		const training = { name: "Training", link: linkOptions({ to: "/train", search: true }) };
		return pathname === "/train"
			? [home, training]
			: [
					home,
					training,
					{ name: "Session", link: linkOptions({ to: "/train/session", search: true }) },
				];
	}

	const cube = tree.find((c) => c.id === params.cubeId);
	if (!cube) return [home];
	const cubeParams = { cubeId: cube.id };
	const cubeCrumb = { name: cube.name, link: linkOptions({ to: "/$cubeId", params: cubeParams }) };

	const set = cube.sets.find((s) => s.id === params.setId);
	if (!set) return [home, cubeCrumb];
	const setParams = { ...cubeParams, setId: set.id };
	const setCrumb = {
		name: set.name,
		link: linkOptions({ to: "/$cubeId/$setId", params: setParams }),
	};

	const subset = set.subsets.find((s) => s.id === params.subsetId);
	if (!subset) return [home, cubeCrumb, setCrumb];
	const subsetParams = { ...setParams, subsetId: subset.id };
	const subsetCrumb = {
		name: subset.name,
		link: linkOptions({ to: "/$cubeId/$setId/$subsetId", params: subsetParams }),
	};

	const item = subset.cases.find((c) => c.id === params.caseId);
	if (!item) return [home, cubeCrumb, setCrumb, subsetCrumb];
	return [
		home,
		cubeCrumb,
		setCrumb,
		subsetCrumb,
		{
			name: item.name,
			link: linkOptions({
				to: "/$cubeId/$setId/$subsetId/$caseId",
				params: { ...subsetParams, caseId: item.id },
			}),
		},
	];
}
