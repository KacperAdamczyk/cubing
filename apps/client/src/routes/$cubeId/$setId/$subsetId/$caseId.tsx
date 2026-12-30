import { createFileRoute } from "@tanstack/solid-router";
import { getCase } from "#lib/data/getCase.js";
import CasePage from "#lib/pages/CasePage.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/$caseId")({
	loader: ({ params }) => {
		const { current, subsetName } = getCase(params);
		return `${current.name} · ${subsetName} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: CasePage,
});
