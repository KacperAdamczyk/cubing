import { Link } from "@tanstack/solid-router";
import { Show } from "solid-js";
import type { Case, ViewType } from "#lib/data/types.js";
import AlgorithmsList from "./AlgorithmsList";
import CubeView from "./cube/CubeView";
import SetupMoves from "./SetupMoves";

interface Props {
	case: Case;
	subsetName: string;
	viewType: ViewType;
	large?: boolean;
}

export default function CaseView(props: Props) {
	return (
		<article
			id={props.case.id}
			data-type={props.viewType}
			class="card card-border @container w-full overflow-hidden border-base-300 bg-(--type-tint) shadow-sm transition-shadow group-hover:shadow-lg"
		>
			<span class="absolute inset-y-0 left-0 w-1.5 bg-(--type-accent)" />
			<div class="flex flex-col items-center gap-4 p-4 pl-5 @md:flex-row @md:gap-6 @md:p-5 @md:pl-7 @2xl:gap-8 @2xl:p-6 @2xl:pl-8">
				<div
					class={`shrink-0 ${props.large ? "size-40 @md:size-44 @2xl:size-56" : "size-28 @md:size-32 @2xl:size-40"}`}
				>
					<CubeView algorithm={props.case.setup} type={props.viewType} />
				</div>
				<div class="flex w-full min-w-0 flex-1 flex-col gap-3">
					<div class="card-title flex-wrap justify-center @md:justify-start">
						<Show
							when={props.large}
							fallback={
								<>
									<h2 class="font-display text-2xl font-extrabold tracking-tight">
										{props.case.name}
									</h2>
									<span class="badge badge-type badge-sm font-bold">{props.subsetName}</span>
								</>
							}
						>
							<h1 class="font-display text-3xl font-extrabold tracking-tight @2xl:text-4xl">
								{props.case.name}
							</h1>
							<Link
								from="/$cubeId/$setId/$subsetId/$caseId"
								to="/$cubeId/$setId/$subsetId"
								hash={props.case.id}
								activeOptions={{ exact: true }}
								class="badge badge-type badge-sm font-bold transition-opacity hover:opacity-80"
							>
								{props.subsetName}
							</Link>
						</Show>
					</div>
					<AlgorithmsList case={props.case} viewType={props.viewType} slim={!props.large} />
					<SetupMoves setup={props.case.setup} />
				</div>
			</div>
		</article>
	);
}
