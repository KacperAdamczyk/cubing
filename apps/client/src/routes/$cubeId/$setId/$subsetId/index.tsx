import { createFileRoute } from "@tanstack/solid-router";
import { getSubset } from "#lib/data/getSubset.js";
import SubsetPage from "#lib/pages/SubsetPage.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/")({
	loader: ({ params }) => {
		const { subset, set } = getSubset(params);
		return `${subset.name} · ${set.name} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: SubsetPage,
});
