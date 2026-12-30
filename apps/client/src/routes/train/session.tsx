import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import Icon from "#lib/components/Icon.js";
import TrainingCard from "#lib/components/training/TrainingCard.js";
import { casesById } from "#lib/training/caseIndex.js";
import { parseCaseIds } from "#lib/training/parseCaseIds.js";
import { parseStep } from "#lib/training/parseStep.js";
import { trainingSearch } from "#lib/training/trainingSearch.js";
import { validateTrainingSearch } from "#lib/training/validateTrainingSearch.js";

export const Route = createFileRoute("/train/session")({
	validateSearch: validateTrainingSearch,
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => {
		const ids = parseCaseIds(deps);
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
	const current = createMemo(() => casesById.get(session().ids[index()]));
	const pickerSearch = () => trainingSearch(session().ids);

	return (
		<div class="flex flex-col gap-6">
			<header class="flex flex-wrap items-center justify-between gap-3">
				<h1 class="page-title">Training session</h1>
				<Link
					to="/train"
					activeOptions={{ exact: true }}
					search={pickerSearch()}
					class="btn btn-sm border-base-300 bg-base-100 hover:border-primary"
				>
					<Icon name="list-checks" class="size-4" />
					Edit selection
				</Link>
			</header>
			<Show
				when={current()}
				fallback={
					<div class="card card-dash items-center gap-4 border-base-300 p-10 text-center">
						<p class="text-muted">Choose at least one case to start a training session.</p>
						<Link to="/train" activeOptions={{ exact: true }} class="btn btn-primary">
							<Icon name="list-checks" class="size-4" />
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
								<Icon name="arrow-left" class="size-4" />
								Previous
							</span>
						}
					>
						<Link
							to="/train/session"
							activeOptions={{ exact: true }}
							search={trainingSearch(session().ids, index() - 1)}
							replace
							class="btn border-base-300 bg-base-100"
						>
							<Icon name="arrow-left" class="size-4" />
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
						<span class="text-sm font-medium text-muted tabular-nums">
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
								<Icon name="arrow-right" class="size-4" />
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
							<Icon name="check" class="size-4" />
						</Link>
					</Show>
				</nav>
			</Show>
		</div>
	);
}
