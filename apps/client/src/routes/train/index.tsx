import { createFileRoute } from "@tanstack/solid-router";
import TrainingPicker from "#lib/pages/TrainingPicker.js";
import { validateTrainingSearch } from "#lib/training/validateTrainingSearch.js";

export const Route = createFileRoute("/train/")({
	validateSearch: validateTrainingSearch,
	head: () => ({ meta: [{ title: "Training · My Cubing Algs" }] }),
	component: TrainingPicker,
});
