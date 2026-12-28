import ArrowRight from "@lucide/solid/icons/arrow-right";
import { Link } from "@tanstack/solid-router";
import { Color } from "cube";
import { For } from "solid-js";
import { cubeSize, setSize } from "#lib/data/catalog.js";
import { count } from "#lib/data/format.js";
import type { Cube } from "#lib/data/types.js";
import F2L from "./cube/F2L";

export default function CubeCard(props: { cube: Cube }) {
	return (
		<Link
			to="/$cubeId"
			params={{ cubeId: props.cube.id }}
			class="card card-side card-border group items-center overflow-hidden border-base-300 bg-base-100 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg"
		>
			<span class="cube-gradient absolute inset-x-0 top-0 h-1"></span>
			<div class="ml-5 size-28 shrink-0 sm:ml-6 sm:size-32">
				<F2L algorithm="" maskedColors={[]} orientation={{ U: Color.W, F: Color.G }} />
			</div>
			<div class="card-body min-w-0 gap-2.5 p-5 sm:p-6">
				<div>
					<h2 class="card-title font-display text-3xl font-extrabold tracking-tight">
						{props.cube.name}
					</h2>
					<p class="text-sm text-base-content/60">
						{count(cubeSize(props.cube), "case")} · {count(props.cube.sets.length, "set")}
					</p>
				</div>
				<ul class="flex flex-wrap gap-1.5">
					<For each={props.cube.sets}>
						{(set) => (
							<li data-type={set.viewType} class="badge badge-ghost badge-sm gap-1.5 font-semibold">
								<span class="size-2 rounded-[2px] bg-(--type-accent)"></span>
								{set.name}
								<span class="text-base-content/50">{setSize(set)}</span>
							</li>
						)}
					</For>
				</ul>
				<span class="inline-flex items-center gap-1 text-sm font-semibold text-primary">
					Browse algorithms
					<ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
				</span>
			</div>
		</Link>
	);
}
