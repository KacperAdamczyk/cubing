import { createFileRoute } from "@tanstack/solid-router";
import { createMemo } from "solid-js";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { count } from "#lib/data/count.js";
import { getSet } from "#lib/data/getSet.js";
import { setSize } from "#lib/data/setSize.js";
import { viewTypeInfo } from "#lib/data/viewTypes.js";

export const Route = createFileRoute("/$cubeId/$setId/")({
	loader: ({ params }) => {
		const { set, cubeName } = getSet(params);
		return `${set.name} · ${cubeName} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: SetPage,
});

function SetPage() {
	const params = Route.useParams();
	const view = createMemo(() => getSet(params()));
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
