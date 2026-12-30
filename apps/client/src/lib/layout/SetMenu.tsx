import { Link } from "@tanstack/solid-router";
import { For } from "solid-js";
import { setSize } from "#lib/data/setSize.js";
import type { CubeSet } from "#lib/data/types.js";
import { exactMatch } from "./exactMatch.js";
import SubsetMenu from "./SubsetMenu";

export default function SetMenu(props: { set: CubeSet; searching: boolean }) {
	return (
		<li
			data-type={props.set.viewType}
			class="[--menu-active-bg:var(--type-soft)] [--menu-active-fg:var(--type-accent)]"
		>
			<Link
				to="/$cubeId/$setId"
				params={{ cubeId: props.set.cubeId, setId: props.set.id }}
				activeOptions={exactMatch}
				class="gap-3 py-2 text-base font-semibold"
			>
				<span class="size-2.5 rounded-[3px] bg-(--type-accent)" />
				{props.set.name}
				<span class="badge badge-sm min-w-6 border-0 bg-base-content/6 font-medium text-muted">
					{setSize(props.set)}
				</span>
			</Link>
			<ul>
				<For each={props.set.subsets}>
					{(subset) => (
						<SubsetMenu cubeId={props.set.cubeId} subset={subset} searching={props.searching} />
					)}
				</For>
			</ul>
		</li>
	);
}
