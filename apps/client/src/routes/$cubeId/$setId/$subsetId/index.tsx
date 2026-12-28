import { createFileRoute } from "@tanstack/solid-router";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { getSubset } from "#lib/data/catalog.js";
import { count } from "#lib/data/format.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/")({
	loader: ({ params }) => getSubset(params),
	head: ({ loaderData }) => ({
		meta: [{ title: `${loaderData?.subset.name} · ${loaderData?.set.name} · My Cubing Algs` }],
	}),
	component: SubsetPage,
});

function SubsetPage() {
	const view = Route.useLoaderData();
	return (
		<div class="flex flex-col gap-8">
			<PageHeader
				eyebrow={`${view().cubeName} · ${view().set.name}`}
				title={view().subset.name}
				stats={[count(view().subset.cases.length, "case")]}
				viewType={view().set.viewType}
			/>
			<PreviewList set={view().set} />
			<CasesList sets={[view().set]} subsetId={view().subset.id} />
		</div>
	);
}
