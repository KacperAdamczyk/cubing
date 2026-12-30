import { Link } from "@tanstack/solid-router";
import { createMemo, For } from "solid-js";
import { cubes } from "#lib/assets/cubes.js";
import { algorithmCount } from "#lib/data/algorithmCount.js";
import { count } from "#lib/data/count.js";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import { cubeLabel } from "#lib/data/cubeLabel.js";
import type { Cube } from "#lib/data/types.js";
import styles from "./CubeCard.module.css";
import Icon from "./Icon";
import SetCard from "./SetCard";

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
