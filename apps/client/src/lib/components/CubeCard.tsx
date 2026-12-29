import ArrowRight from "@lucide/solid/icons/arrow-right";
import ArrowUpRight from "@lucide/solid/icons/arrow-up-right";
import Box from "@lucide/solid/icons/box";
import Code from "@lucide/solid/icons/code";
import Grid from "@lucide/solid/icons/grid-2x2";
import Layers from "@lucide/solid/icons/layers";
import { Link } from "@tanstack/solid-router";
import { createMemo, For } from "solid-js";
import { cubes } from "#lib/assets/cubes.js";
import { cubeSize, setSize } from "#lib/data/catalog.js";
import { count, cubeLabel } from "#lib/data/format.js";
import type { Cube, CubeSet } from "#lib/data/types.js";
import { viewTypeInfo } from "#lib/data/viewTypes.js";
import styles from "./CubeCard.module.css";

function SetCard(props: { set: CubeSet }) {
	return (
		<Link
			to="/$cubeId/$setId"
			params={{ cubeId: props.set.cubeId, setId: props.set.id }}
			data-type={props.set.viewType}
			class={`panel interactive group isolate items-center overflow-hidden ${styles.set}`}
		>
			<img src={cubes[props.set.viewType]} width="384" height="384" alt="" class={styles.diagram} />
			<div class="min-w-0 flex-1 sm:w-full">
				<div class="flex flex-wrap items-center gap-2.5">
					<h3 class="text-2xl font-semibold tracking-tight sm:text-[1.65rem]">{props.set.name}</h3>
					<span class="badge badge-sm badge-type font-medium">
						{count(setSize(props.set), "case")}
					</span>
				</div>
				<p class="mt-0.5 text-sm text-muted sm:text-[0.94rem]">
					{viewTypeInfo[props.set.viewType].label}
				</p>
			</div>
			<ArrowUpRight
				class="size-5 shrink-0 text-muted transition-colors group-hover:text-(--type-accent) sm:absolute sm:top-5 sm:right-5"
				aria-hidden="true"
			/>
		</Link>
	);
}

export default function CubeCard(props: { cube: Cube }) {
	const algorithms = createMemo(() =>
		props.cube.sets
			.flatMap((set) => set.subsets)
			.flatMap((subset) => subset.cases)
			.reduce((total, item) => total + item.algorithms.length, 0),
	);

	return (
		<>
			<section class={`card isolate justify-center overflow-hidden ${styles.cover}`}>
				<div class={styles.art} aria-hidden="true">
					<img src={cubes.all} alt="" width="900" height="900" fetchpriority="high" />
				</div>
				<div class="flex flex-col items-start">
					<span class="flex items-center gap-2 text-sm font-medium tracking-wide text-primary">
						<Box class="size-4" aria-hidden="true" />
						{cubeLabel(props.cube.name)}
					</span>
					<h1 class={styles.title}>Algorithm library</h1>
					<ul class={styles.stats}>
						<li>
							<Layers aria-hidden="true" />
							{count(props.cube.sets.length, "set")}
						</li>
						<li>
							<Grid aria-hidden="true" />
							{count(cubeSize(props.cube), "case")}
						</li>
						<li>
							<Code aria-hidden="true" />
							{count(algorithms(), "algorithm")}
						</li>
					</ul>
					<Link
						to="/$cubeId"
						params={{ cubeId: props.cube.id }}
						class="btn btn-primary group h-11 gap-3 px-5 text-[0.94rem]"
					>
						Browse algorithms
						<ArrowRight
							class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
							aria-hidden="true"
						/>
					</Link>
				</div>
			</section>

			<section>
				<h2 class="mb-3 text-xl font-semibold tracking-tight sm:mb-4 sm:text-2xl">Explore sets</h2>
				<div class="grid gap-3 sm:grid-cols-3 sm:gap-4 xl:gap-5">
					<For each={props.cube.sets}>{(set) => <SetCard set={set} />}</For>
				</div>
			</section>
		</>
	);
}
