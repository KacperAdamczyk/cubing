import { useParams } from "@tanstack/solid-router";
import { createMemo } from "solid-js";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { count } from "#lib/data/count.js";
import { getSet } from "#lib/data/getSet.js";
import { setSize } from "#lib/data/setSize.js";
import { viewTypeInfo } from "#lib/data/viewTypes.js";

export default function SetPage() {
	const params = useParams({ from: "/$cubeId/$setId/" });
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
