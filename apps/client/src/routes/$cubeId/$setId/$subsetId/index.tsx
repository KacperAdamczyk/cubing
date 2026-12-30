import { createFileRoute } from "@tanstack/solid-router";
import { createMemo } from "solid-js";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { count } from "#lib/data/count.js";
import { getSubset } from "#lib/data/getSubset.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/")({
	loader: ({ params }) => {
		const { subset, set } = getSubset(params);
		return `${subset.name} · ${set.name} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: SubsetPage,
});

function SubsetPage() {
	const params = Route.useParams();
	const view = createMemo(() => getSubset(params()));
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
