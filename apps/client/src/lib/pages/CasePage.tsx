import { useParams } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import CaseView from "#lib/components/CaseView.js";
import NeighborLink from "#lib/components/NeighborLink.js";
import { getCase } from "#lib/data/getCase.js";

export default function CasePage() {
	const params = useParams({ from: "/$cubeId/$setId/$subsetId/$caseId" });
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
