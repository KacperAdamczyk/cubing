import Play from "@lucide/solid/icons/play";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import PageHeader from "#lib/components/PageHeader.js";
import SelectionTree from "#lib/components/training/SelectionTree.js";
import { catalog } from "#lib/data/catalog.js";
import { count } from "#lib/data/format.js";
import {
	flattenTree,
	parseCaseIds,
	toggleIds,
	trainingSearch,
	validateTrainingSearch,
} from "#lib/training/selection.js";

export const Route = createFileRoute("/train/")({
	validateSearch: validateTrainingSearch,
	head: () => ({ meta: [{ title: "Training · My Cubing Algs" }] }),
	component: TrainingPicker,
});

const order = flattenTree(catalog).map((entry) => entry.case.id);

function TrainingPicker() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	// The URL is the only selection state. Starting a drill always uses catalog order.
	const selected = createMemo(() => {
		const ids = new Set(parseCaseIds(search()));
		return new Set(order.filter((id) => ids.has(id)));
	});
	const update = (ids: string[]) =>
		navigate({ to: "/train", search: trainingSearch(ids), replace: true, resetScroll: false });
	const toggle = (ids: string[], checked: boolean) =>
		update(toggleIds(order, selected(), ids, checked));
	const label = () => `${count(selected().size, "case")} selected`;

	return (
		<div class="flex flex-col gap-4 sm:gap-6">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<PageHeader
					title="Algorithm training"
					description="Choose cases to practice, then reveal each solution to check your moves."
					stats={[count(order.length, "case")]}
				/>
				<div class="flex gap-2">
					<button
						type="button"
						class="btn btn-sm border-base-300 bg-base-100 hover:border-primary"
						disabled={selected().size === order.length}
						onClick={() => update(order)}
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
							<Play class="size-4" aria-hidden="true" />
							Start training
						</span>
					}
				>
					<Link
						to="/train/session"
						search={trainingSearch([...selected()])}
						class="btn btn-primary shrink-0 max-sm:px-3"
					>
						<Play class="size-4" aria-hidden="true" />
						Start training
					</Link>
				</Show>
			</div>
		</div>
	);
}
