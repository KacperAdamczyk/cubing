import { createFileRoute } from "@tanstack/solid-router";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { getSet, setSize } from "#lib/data/catalog.js";
import { count } from "#lib/data/format.js";
import { viewTypeInfo } from "#lib/data/viewTypes.js";

export const Route = createFileRoute("/$cubeId/$setId/")({
	loader: ({ params }) => getSet(params),
	head: ({ loaderData }) => ({
		meta: [{ title: `${loaderData?.set.name} · ${loaderData?.cubeName} · My Cubing Algs` }],
	}),
	component: SetPage,
});

function SetPage() {
	const view = Route.useLoaderData();
	const set = () => view().set;
	const info = () => viewTypeInfo[set().viewType];
	return (
		<div class="flex flex-col gap-8">
			<PageHeader
				eyebrow={`${view().cubeName} · ${info().label}`}
				title={set().name}
				description={info().description}
				stats={[count(setSize(set()), "case"), count(set().subsets.length, "subset")]}
				viewType={set().viewType}
			/>
			<PreviewList set={set()} />
			<CasesList sets={[set()]} />
		</div>
	);
}
