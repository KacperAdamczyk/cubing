import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import Icon from "#lib/components/Icon.js";
import PageHeader from "#lib/components/PageHeader.js";
import SelectionTree from "#lib/components/training/SelectionTree.js";
import { count } from "#lib/data/count.js";
import { caseIds } from "#lib/training/caseIndex.js";
import { inCatalogOrder } from "#lib/training/inCatalogOrder.js";
import { parseCaseIds } from "#lib/training/parseCaseIds.js";
import { toggleIds } from "#lib/training/toggleIds.js";
import { trainingSearch } from "#lib/training/trainingSearch.js";
import { validateTrainingSearch } from "#lib/training/validateTrainingSearch.js";

export const Route = createFileRoute("/train/")({
	validateSearch: validateTrainingSearch,
	head: () => ({ meta: [{ title: "Training · My Cubing Algs" }] }),
	component: TrainingPicker,
});

function TrainingPicker() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	// The URL is the only selection state. Starting a drill always uses catalog order.
	const selected = createMemo(() => new Set(parseCaseIds(search())));
	const update = (ids: readonly string[]) =>
		navigate({ to: "/train", search: trainingSearch(ids), replace: true, resetScroll: false });
	const toggle = (ids: string[], checked: boolean) => update(toggleIds(selected(), ids, checked));
	const label = () => `${count(selected().size, "case")} selected`;

	return (
		<div class="flex flex-col gap-4 sm:gap-6">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<PageHeader
					title="Algorithm training"
					description="Choose cases to practice, then reveal each solution to check your moves."
					stats={[count(caseIds.length, "case")]}
				/>
				<div class="flex gap-2">
					<button
						type="button"
						class="btn btn-sm border-base-300 bg-base-100 hover:border-primary"
						disabled={selected().size === caseIds.length}
						onClick={() => update(caseIds)}
					>
						Select all
					</button>
					<button
						type="button"
						class="btn btn-ghost btn-sm"
						disabled={selected().size === 0}
						onClick={() => update([])}
					>
						Clear
					</button>
				</div>
			</div>
			<SelectionTree selected={selected()} onToggle={toggle} />
			<div class="sticky bottom-3 z-10 flex items-center justify-between gap-2 rounded-box border border-base-300 bg-base-100/95 p-3 pl-4 shadow-[0_6px_25px_#08091a26] backdrop-blur-md sm:bottom-5 sm:p-4 sm:pl-6">
				<p class="text-sm font-medium text-base-content/85 sm:text-base" aria-live="polite">
					{selected().size ? label() : "Nothing selected yet"}
				</p>
				<Show
					when={selected().size > 0}
					fallback={
						<span class="btn btn-disabled shrink-0 max-sm:px-3" aria-disabled="true">
							<Icon name="play" class="size-4" />
							Start training
						</span>
					}
				>
					<Link
						to="/train/session"
						search={trainingSearch(inCatalogOrder(selected()))}
						class="btn btn-primary shrink-0 max-sm:px-3"
					>
						<Icon name="play" class="size-4" />
						Start training
					</Link>
				</Show>
			</div>
		</div>
	);
}
