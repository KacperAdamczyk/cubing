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
		<div class="flex flex-col gap-8">
			<PageHeader
				eyebrow="Practice"
				title="Algorithm training"
				description="Tick the cases you want to revise, then go through them one at a time: set up the cube, recall the alg and reveal the solution to check yourself."
				stats={[label()]}
			/>
			<section class="card card-border border-base-300 bg-base-100 shadow-sm">
				<header class="flex flex-wrap items-center justify-between gap-2 border-b border-base-300 px-4 py-2.5">
					<h2 class="eyebrow">Cases</h2>
					<div class="flex gap-1">
						<button
							type="button"
							class="btn btn-ghost btn-xs"
							disabled={selected().size === order.length}
							onClick={() => update(order)}
						>
							Select all
						</button>
						<button
							type="button"
							class="btn btn-ghost btn-xs"
							disabled={selected().size === 0}
							onClick={() => update([])}
						>
							Clear
						</button>
					</div>
				</header>
				<div class="p-2 sm:p-3">
					<SelectionTree selected={selected()} onToggle={toggle} />
				</div>
			</section>
			<div class="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-box border border-base-300 bg-base-100/90 p-3 pl-4 shadow-lg backdrop-blur-md">
				<p class="text-sm font-semibold text-base-content/70" aria-live="polite">
					{selected().size ? label() : "Nothing selected yet"}
				</p>
				<Show
					when={selected().size > 0}
					fallback={
						<span class="btn btn-disabled" aria-disabled="true">
							<Play class="size-4" aria-hidden="true" />
							Start training
						</span>
					}
				>
					<Link
						to="/train/session"
						search={trainingSearch([...selected()])}
						class="btn btn-primary"
					>
						<Play class="size-4" aria-hidden="true" />
						Start training
					</Link>
				</Show>
			</div>
		</div>
	);
}
