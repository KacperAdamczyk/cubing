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
			<h2 class="sr-only">Cases</h2>
			<div class="flex flex-col gap-7">
				<For
					each={groups()}
					fallback={
						<div class="card card-dash border-base-300 p-10 text-center text-muted">
							No cases found.
						</div>
					}
				>
					{({ set, subset }) => {
						const params = { cubeId: set.cubeId, setId: set.id, subsetId: subset.id };
						return (
							<section data-type={set.viewType} class="flex flex-col gap-3">
								<Show when={groups().length > 1}>
									<header class="sticky top-16 z-10 flex items-center gap-2.5 bg-base-200/95 py-2 backdrop-blur-md">
										<span class="size-2.5 shrink-0 rounded-[3px] bg-(--type-accent)" />
										<h2 class="text-lg font-semibold tracking-tight sm:text-xl">
											<Link to="/$cubeId/$setId/$subsetId" params={params} class="link link-hover">
												{subset.name}
											</Link>
										</h2>
										<Show when={showSetNames()}>
											<span class="badge badge-type badge-sm font-medium">{set.name}</span>
										</Show>
										<span class="ml-auto shrink-0 text-sm font-medium text-muted">
											{count(subset.cases.length, "case")}
										</span>
									</header>
								</Show>
								<div class="flex flex-col gap-3">
									<For each={subset.cases}>
										{(item) => (
											<CaseView case={item} viewType={set.viewType}>
												<Link
													to="/$cubeId/$setId/$subsetId/$caseId"
													params={{ ...params, caseId: item.id }}
													class="after:absolute after:inset-0 after:rounded-box focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-(--type-accent)"
												>
													{item.name}
													<span class="sr-only"> · {subset.name}</span>
												</Link>
											</CaseView>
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
