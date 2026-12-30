import { Link } from "@tanstack/solid-router";
import { createMemo, For } from "solid-js";
import { cubes } from "#lib/assets/cubes.js";
import Icon from "#lib/components/Icon.js";
import { algorithmCount } from "#lib/data/algorithmCount.js";
import { count } from "#lib/data/count.js";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import { cubeLabel } from "#lib/data/cubeLabel.js";
import { setSize } from "#lib/data/setSize.js";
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
			<Icon
				name="arrow-up-right"
				class="size-5 shrink-0 text-muted transition-colors group-hover:text-(--type-accent) sm:absolute sm:top-5 sm:right-5"
			/>
		</Link>
	);
}

export default function CubeCard(props: { cube: Cube }) {
	const entries = createMemo(() => cubeEntries(props.cube));

	return (
		<>
			<section class={`card isolate justify-center overflow-hidden ${styles.cover}`}>
				<div class={styles.art} aria-hidden="true">
					<img src={cubes.all} alt="" width="900" height="900" fetchpriority="high" />
				</div>
				<div class="flex flex-col items-start">
					<span class="flex items-center gap-2 text-sm font-medium tracking-wide text-primary">
						<Icon name="box" class="size-4" />
						{cubeLabel(props.cube.name)}
					</span>
					<h1 class={styles.title}>Algorithm library</h1>
					<ul class={styles.stats}>
						<li>
							<Icon name="layers" />
							{count(props.cube.sets.length, "set")}
						</li>
						<li>
							<Icon name="grid-2x2" />
							{count(entries().length, "case")}
						</li>
						<li>
							<Icon name="code" />
							{count(algorithmCount(entries()), "algorithm")}
						</li>
					</ul>
					<Link
						to="/$cubeId"
						params={{ cubeId: props.cube.id }}
						class="btn btn-primary group h-11 gap-3 px-5 text-[0.94rem]"
					>
						Browse algorithms
						<Icon
							name="arrow-right"
							class="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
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
