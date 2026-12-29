import ArrowUpRight from "@lucide/solid/icons/arrow-up-right";
import { Link } from "@tanstack/solid-router";
import { type Element, Show } from "solid-js";
import type { Case, ViewType } from "#lib/data/types.js";
import AlgorithmsList from "./AlgorithmsList";
import CubeView from "./cube/CubeView";
import SetupMoves from "./SetupMoves";

type Props = {
	case: Case;
	viewType: ViewType;
} & (
	| { large: true; subsetName: string; children?: never }
	| { large?: false; children: Element; subsetName?: never }
);

export default function CaseView(props: Props) {
	return (
		<article
			id={props.case.id}
			data-type={props.viewType}
			class={["panel @container w-full", { "interactive group": !props.large }]}
		>
			<div
				class={[
					"grid items-center gap-4 @lg:grid-cols-[auto_1fr] @lg:gap-x-6 @3xl:gap-x-9",
					{
						"p-5 @lg:p-7 @3xl:p-9": props.large,
						"grid-cols-[auto_1fr] p-4 @lg:p-5 @3xl:px-7": !props.large,
					},
				]}
			>
				<div
					class={[
						"diagram self-center justify-self-center @lg:row-span-2",
						{
							"size-40 @lg:size-44 @3xl:size-56": props.large,
							"size-16 @lg:size-26 @3xl:size-30": !props.large,
						},
					]}
				>
					<CubeView algorithm={props.case.setup} type={props.viewType} />
				</div>
				<Show
					when={props.large}
					fallback={
						<div class="flex min-w-0 items-center justify-between gap-2">
							<h2 class="text-xl leading-tight font-semibold tracking-tight @lg:text-2xl">
								{props.children}
							</h2>
							<ArrowUpRight
								class="size-5 shrink-0 text-muted transition-colors group-hover:text-(--type-accent)"
								aria-hidden="true"
							/>
						</div>
					}
				>
					<div class="flex flex-wrap items-center justify-center gap-3 @lg:justify-start">
						<h1 class="page-title">{props.case.name}</h1>
						<Link
							from="/$cubeId/$setId/$subsetId/$caseId"
							to="/$cubeId/$setId/$subsetId"
							hash={props.case.id}
							activeOptions={{ exact: true }}
							class="badge badge-type font-medium hover:underline"
						>
							{props.subsetName}
						</Link>
					</div>
				</Show>
				<div class="col-span-full flex min-w-0 flex-col gap-3 @lg:col-span-1">
					<AlgorithmsList case={props.case} viewType={props.viewType} slim={!props.large} />
					<SetupMoves setup={props.case.setup} />
				</div>
			</div>
		</article>
	);
}
