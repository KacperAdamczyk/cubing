import { createFileRoute } from "@tanstack/solid-router";
import TrainingSession from "#lib/pages/TrainingSession.js";
import { parseCaseIds } from "#lib/training/parseCaseIds.js";
import { parseStep } from "#lib/training/parseStep.js";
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
