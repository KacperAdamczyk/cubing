import { Link } from "@tanstack/solid-router";
import { cubes } from "#lib/assets/cubes.js";
import { count } from "#lib/data/count.js";
import { setSize } from "#lib/data/setSize.js";
import type { CubeSet } from "#lib/data/types.js";
import { viewTypeInfo } from "#lib/data/viewTypes.js";
import Icon from "./Icon";
import styles from "./SetCard.module.css";

export default function SetCard(props: { set: CubeSet }) {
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
