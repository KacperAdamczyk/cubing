import { Link, linkOptions } from "@tanstack/solid-router";
import { createMemo, For } from "solid-js";
import { cubeSize, setSize } from "#lib/data/catalog.js";
import type { Cube, CubeSet } from "#lib/data/types.js";
import CubeView from "./cube/CubeView";

type Props = { cube: Cube } | { set: CubeSet };

function previews(props: Props) {
	if ("cube" in props) {
		const { cube } = props;
		const cubeId = cube.id;
		return [
			{
				link: linkOptions({ to: "/$cubeId", params: { cubeId } }),
				name: "All",
				size: cubeSize(cube),
				viewType: "all" as const,
				algorithm: "",
			},
			...cube.sets.map((set) => ({
				link: linkOptions({ to: "/$cubeId/$setId", params: { cubeId, setId: set.id } }),
				name: set.name,
				size: setSize(set),
				viewType: set.viewType,
				algorithm: "",
			})),
		];
	}
	const { set } = props;
	const params = { cubeId: set.cubeId, setId: set.id };
	return [
		{
			link: linkOptions({ to: "/$cubeId/$setId", params }),
			name: "All",
			size: setSize(set),
			viewType: set.viewType,
			algorithm: "",
		},
		...set.subsets.map((subset) => ({
			link: linkOptions({
				to: "/$cubeId/$setId/$subsetId",
				params: { ...params, subsetId: subset.id },
			}),
			name: subset.name,
			size: subset.cases.length,
			viewType: set.viewType,
			algorithm: subset.previewAlgorithm,
		})),
	];
}

export default function PreviewList(props: Props) {
	const items = createMemo(() => previews(props));
	return (
		<section class="flex flex-col gap-3">
			<h2 class="eyebrow">{"cube" in props ? "Sets" : "Subsets"}</h2>
			<div class="-mx-4 -my-1 sm:mx-0">
				<div class="carousel w-full gap-3 px-4 py-1 sm:flex-wrap sm:overflow-visible sm:px-0">
					<For each={items()}>
						{(item) => (
							<Link
								{...item.link}
								data-type={item.viewType}
								activeOptions={{ exact: true, includeSearch: false }}
								activeProps={{
									class:
										"border-(--type-accent) bg-(--type-tint) shadow-[0_0_0_1px_var(--type-accent)]",
								}}
								inactiveProps={{ class: "border-base-300 bg-base-100 shadow-sm" }}
								class="card card-border carousel-item box-border w-32 flex-col items-center gap-2 overflow-hidden p-3 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md sm:w-34"
							>
								<span
									class={`absolute inset-x-0 top-0 h-1 ${item.viewType === "all" ? "cube-gradient" : "bg-(--type-accent)"}`}
								/>
								<div class="size-16 sm:size-18">
									<CubeView
										algorithm={item.algorithm}
										type={item.viewType === "all" ? "PLL" : item.viewType}
									/>
								</div>
								<span class="font-display text-center text-[15px] leading-tight font-bold tracking-tight sm:text-base">
									{item.name}
								</span>
								<span class="badge badge-ghost badge-sm mt-auto font-semibold text-base-content/70">
									{item.size}
								</span>
							</Link>
						)}
					</For>
				</div>
			</div>
		</section>
	);
}
