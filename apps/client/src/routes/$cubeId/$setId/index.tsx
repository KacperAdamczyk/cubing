import { createFileRoute } from "@tanstack/solid-router";
import { getSet } from "#lib/data/getSet.js";
import SetPage from "#lib/pages/SetPage.js";

export const Route = createFileRoute("/$cubeId/$setId/")({
	loader: ({ params }) => {
		const { set, cubeName } = getSet(params);
		return `${set.name} · ${cubeName} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: SetPage,
});
