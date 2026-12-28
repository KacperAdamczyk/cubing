import { Link } from "@tanstack/solid-router";
import { createMemo, For, Show } from "solid-js";
import { count } from "#lib/data/format.js";
import type { CubeSet } from "#lib/data/types.js";
import CaseView from "./CaseView";

interface Props {
	sets: CubeSet[];
	subsetId?: string;
}

export default function CasesList(props: Props) {
	const groups = createMemo(() =>
		props.sets.flatMap((set) =>
			set.subsets
				.filter(
					(subset) => subset.cases.length && (!props.subsetId || subset.id === props.subsetId),
				)
				.map((subset) => ({ set, subset })),
		),
	);
	const showSetNames = createMemo(() => new Set(groups().map(({ set }) => set.id)).size > 1);

	return (
		<section class="flex flex-col gap-3">
			<h2 class="eyebrow">Cases</h2>
			<div class="flex flex-col gap-8">
				<For
					each={groups()}
					fallback={
						<div class="card card-dash border-base-300 p-10 text-center text-base-content/50">
							No cases found.
						</div>
					}
				>
					{({ set, subset }) => {
						const params = { cubeId: set.cubeId, setId: set.id, subsetId: subset.id };
						return (
							<section data-type={set.viewType} class="flex flex-col gap-3">
								<Show when={groups().length > 1}>
									<header class="sticky top-16 z-10 -mx-1 flex items-center gap-2.5 rounded-field bg-base-200/85 px-2 py-1.5 backdrop-blur-md">
										<span class="size-2.5 shrink-0 rounded-[3px] bg-(--type-accent)" />
										<h2 class="font-display text-lg font-bold tracking-tight">
											<Link to="/$cubeId/$setId/$subsetId" params={params} class="link link-hover">
												{subset.name}
											</Link>
										</h2>
										<Show when={showSetNames()}>
											<span class="badge badge-type badge-sm font-bold">{set.name}</span>
										</Show>
										<span class="ml-auto text-xs font-semibold text-base-content/50">
											{count(subset.cases.length, "case")}
										</span>
									</header>
								</Show>
								<div class="flex flex-col gap-4">
									<For each={subset.cases}>
										{(item) => (
											<Link
												to="/$cubeId/$setId/$subsetId/$caseId"
												params={{ ...params, caseId: item.id }}
												aria-label={`${item.name} · ${subset.name}`}
												class="group block w-full rounded-box transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--type-accent)"
											>
												<CaseView case={item} subsetName={subset.name} viewType={set.viewType} />
											</Link>
										)}
									</For>
								</div>
							</section>
						);
					}}
				</For>
			</div>
		</section>
	);
}
