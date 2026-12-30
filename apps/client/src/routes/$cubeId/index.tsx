import { createFileRoute } from "@tanstack/solid-router";
import { createMemo } from "solid-js";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { count } from "#lib/data/count.js";
import { cubeLabel } from "#lib/data/cubeLabel.js";
import { cubeSize } from "#lib/data/cubeSize.js";
import { getCube } from "#lib/data/getCube.js";

export const Route = createFileRoute("/$cubeId/")({
	loader: ({ params }) => {
		const { name } = getCube(params);
		return `${name} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: CubePage,
});

function CubePage() {
	const params = Route.useParams();
	const cube = createMemo(() => getCube(params()));
	return (
		<div class="flex flex-col gap-8">
			<PageHeader
				title={cubeLabel(cube().name)}
				stats={[count(cubeSize(cube()), "case"), count(cube().sets.length, "set")]}
			/>
			<PreviewList cube={cube()} />
			<CasesList sets={cube().sets} />
		</div>
	);
}
