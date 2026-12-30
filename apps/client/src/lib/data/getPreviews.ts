import { linkOptions } from "@tanstack/solid-router";
import { cubeSize } from "./cubeSize.js";
import { setSize } from "./setSize.js";
import type { Cube, CubeSet } from "./types.js";

export type PreviewSource = { cube: Cube } | { set: CubeSet };

export function getPreviews(source: PreviewSource) {
	if ("cube" in source) {
		const { cube } = source;
		const cubeId = cube.id;
		return [
			{
				link: linkOptions({ to: "/$cubeId", params: { cubeId } }),
				name: "All",
				size: cubeSize(cube),
				viewType: "all" as const,
				diagram: null,
			},
			...cube.sets.map((set) => ({
				link: linkOptions({ to: "/$cubeId/$setId", params: { cubeId, setId: set.id } }),
				name: set.name,
				size: setSize(set),
				viewType: set.viewType,
				diagram: null,
			})),
		];
	}
	const { set } = source;
	const params = { cubeId: set.cubeId, setId: set.id };
	return [
		{
			link: linkOptions({ to: "/$cubeId/$setId", params }),
			name: "All",
			size: setSize(set),
			viewType: set.viewType,
			diagram: null,
		},
		...set.subsets.map((subset) => ({
			link: linkOptions({
				to: "/$cubeId/$setId/$subsetId",
				params: { ...params, subsetId: subset.id },
			}),
			name: subset.name,
			size: subset.cases.length,
			viewType: set.viewType,
			diagram: subset.preview,
		})),
	];
}
