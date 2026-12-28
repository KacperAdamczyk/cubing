import { createFileRoute } from "@tanstack/solid-router";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { cubeSize, getCube } from "#lib/data/catalog.js";
import { count } from "#lib/data/format.js";

export const Route = createFileRoute("/$cubeId/")({
	loader: ({ params }) => getCube(params),
	head: ({ loaderData }) => ({
		meta: [{ title: `${loaderData?.name} · My Cubing Algs` }],
	}),
	component: CubePage,
});

function CubePage() {
	const cube = Route.useLoaderData();
	return (
		<div class="flex flex-col gap-8">
			<PageHeader
				title={cube().name}
				description="Every algorithm for this cube, grouped by set and subset."
				stats={[count(cubeSize(cube()), "case"), count(cube().sets.length, "set")]}
			/>
			<PreviewList cube={cube()} />
			<CasesList sets={cube().sets} />
		</div>
	);
}
