import { createFileRoute } from "@tanstack/solid-router";
import { getCube } from "#lib/data/getCube.js";
import CubePage from "#lib/pages/CubePage.js";

export const Route = createFileRoute("/$cubeId/")({
	loader: ({ params }) => {
		const { name } = getCube(params);
		return `${name} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: CubePage,
});
