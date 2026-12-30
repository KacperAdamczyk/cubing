import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import CaseView from "#lib/components/CaseView.js";
import CubeView from "#lib/components/cube/CubeView.js";
import Icon from "#lib/components/Icon.js";
import { getCase } from "#lib/data/getCase.js";
import type { Case } from "#lib/data/types.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/$caseId")({
	loader: ({ params }) => {
		const { current, subsetName } = getCase(params);
		return `${current.name} · ${subsetName} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: CasePage,
});

function NeighborLink(props: { item: Case; next?: boolean }) {
	return (
		<Link
			from={Route.fullPath}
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

function CasePage() {
	const params = Route.useParams();
	const view = createMemo(() => getCase(params()));
	return (
		<div data-type={view().viewType} class="flex flex-col gap-6">
			<CaseView
				case={view().current}
				viewType={view().viewType}
				subsetName={view().subsetName}
				large
			/>
			<p class="divider my-0 text-sm font-medium text-muted">
				Case {view().position} of {view().total} in {view().subsetName}
			</p>
			<nav aria-label="Neighbouring cases" class="grid gap-3 sm:grid-cols-2">
				<Show when={view().previous}>{(previous) => <NeighborLink item={previous()} />}</Show>
				<Show when={view().next}>{(next) => <NeighborLink item={next()} next />}</Show>
			</nav>
		</div>
	);
}
