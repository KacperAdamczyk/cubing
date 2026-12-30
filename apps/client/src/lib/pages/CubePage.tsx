import { useParams } from "@tanstack/solid-router";
import { createMemo } from "solid-js";
import CasesList from "#lib/components/CasesList.js";
import PageHeader from "#lib/components/PageHeader.js";
import PreviewList from "#lib/components/PreviewList.js";
import { count } from "#lib/data/count.js";
import { cubeLabel } from "#lib/data/cubeLabel.js";
import { cubeSize } from "#lib/data/cubeSize.js";
import { getCube } from "#lib/data/getCube.js";

export default function CubePage() {
	const params = useParams({ from: "/$cubeId/" });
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
