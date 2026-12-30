import { Link } from "@tanstack/solid-router";
import type { Case } from "#lib/data/types.js";
import CubeView from "./cube/CubeView";
import Icon from "./Icon";

export default function NeighborLink(props: { item: Case; next?: boolean }) {
	return (
		<Link
			from="/$cubeId/$setId/$subsetId/$caseId"
			to="."
			params={{ caseId: props.item.id }}
			class={`panel interactive group items-center gap-4 p-4 ${props.next ? "flex-row-reverse text-right sm:col-start-2" : "flex-row"}`}
		>
			<Icon
				name={props.next ? "arrow-right" : "arrow-left"}
				class={`size-4 shrink-0 text-muted motion-safe:transition-transform ${props.next ? "motion-safe:group-hover:translate-x-0.5" : "motion-safe:group-hover:-translate-x-0.5"}`}
			/>
			<div class="size-12 shrink-0">
				<CubeView diagram={props.item.diagram} />
			</div>
			<div class="min-w-0">
				<p class="eyebrow">{props.next ? "Next" : "Previous"}</p>
				<p class="truncate text-lg font-semibold tracking-tight">{props.item.name}</p>
			</div>
		</Link>
	);
}
