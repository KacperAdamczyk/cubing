import ArrowLeft from "@lucide/solid/icons/arrow-left";
import ArrowRight from "@lucide/solid/icons/arrow-right";
import Check from "@lucide/solid/icons/check";
import ListChecks from "@lucide/solid/icons/list-checks";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import TrainingCard from "#lib/components/training/TrainingCard.js";
import { catalog } from "#lib/data/catalog.js";
import {
	flattenTree,
	parseCaseIds,
	parseStep,
	resolveEntries,
	trainingSearch,
	validateTrainingSearch,
} from "#lib/training/selection.js";

const catalogue = flattenTree(catalog);

export const Route = createFileRoute("/train/session")({
	validateSearch: validateTrainingSearch,
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => {
		const ids = resolveEntries(catalogue, parseCaseIds(deps)).map((entry) => entry.case.id);
		return { ids, index: parseStep(deps, ids.length) };
	},
	head: ({ loaderData }) => {
		const title = loaderData?.ids.length
			? `Training ${loaderData.index + 1} of ${loaderData.ids.length}`
			: "Training";
		return { meta: [{ title: `${title} · My Cubing Algs` }] };
	},
	component: TrainingSession,
});

function TrainingSession() {
	const session = Route.useLoaderData();
	const index = () => session().index;
	const total = () => session().ids.length;
	const current = createMemo(() =>
		catalogue.find((entry) => entry.case.id === session().ids[index()]),
	);
	const pickerSearch = () => trainingSearch(session().ids);

	return (
		<div class="flex flex-col gap-6">
			<header class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
				<div class="min-w-0">
					<p class="mb-1 text-sm font-semibold text-base-content/55">Practice</p>
					<h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
						Training session
					</h1>
				</div>
				<Link
					to="/train"
					activeOptions={{ exact: true }}
					search={pickerSearch()}
					class="btn btn-ghost btn-sm"
				>
					<ListChecks class="size-4" aria-hidden="true" />
					Edit selection
				</Link>
			</header>
			<Show
				when={current()}
				fallback={
					<div class="card card-dash items-center gap-4 border-base-300 p-10 text-center">
						<p class="text-base-content/60">
							No cases selected — pick the ones you want to revise first.
						</p>
						<Link to="/train" activeOptions={{ exact: true }} class="btn btn-primary">
							<ListChecks class="size-4" aria-hidden="true" />
							Pick cases
						</Link>
					</div>
				}
			>
				{/* Reset the reveal for each new case while keeping keyboard focus on the step links. */}
				<Show when={current()} keyed>
					{(entry) => <TrainingCard entry={entry} index={index()} total={total()} />}
				</Show>
				<nav aria-label="Session steps" class="flex items-center justify-between gap-3">
					<Show
						when={index() > 0}
						fallback={
							<span class="btn btn-disabled" aria-disabled="true">
								<ArrowLeft class="size-4" aria-hidden="true" />
								Previous
							</span>
						}
					>
						<Link
							to="/train/session"
							activeOptions={{ exact: true }}
							search={trainingSearch(session().ids, index() - 1)}
							replace
							class="btn"
						>
							<ArrowLeft class="size-4" aria-hidden="true" />
							Previous
						</Link>
					</Show>
					<div class="flex min-w-0 flex-1 flex-col items-center gap-1">
						<progress
							class="progress progress-primary w-full max-w-xs"
							value={index() + 1}
							max={total()}
							aria-label="Session progress"
						/>
						<span class="text-xs font-semibold text-base-content/50 tabular-nums">
							{index() + 1} / {total()}
						</span>
					</div>
					<Show
						when={index() === total() - 1}
						fallback={
							<Link
								to="/train/session"
								activeOptions={{ exact: true }}
								search={trainingSearch(session().ids, index() + 1)}
								replace
								class="btn btn-primary"
							>
								Next
								<ArrowRight class="size-4" aria-hidden="true" />
							</Link>
						}
					>
						<Link
							to="/train"
							activeOptions={{ exact: true }}
							search={pickerSearch()}
							replace
							class="btn btn-primary"
						>
							Finish
							<Check class="size-4" aria-hidden="true" />
						</Link>
					</Show>
				</nav>
			</Show>
		</div>
	);
}
