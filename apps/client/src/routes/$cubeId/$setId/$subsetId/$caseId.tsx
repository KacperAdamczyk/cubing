import ArrowLeft from "@lucide/solid/icons/arrow-left";
import ArrowRight from "@lucide/solid/icons/arrow-right";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, Show } from "solid-js";
import CaseView from "#lib/components/CaseView.js";
import CubeView from "#lib/components/cube/CubeView.js";
import { getCase } from "#lib/data/catalog.js";

export const Route = createFileRoute("/$cubeId/$setId/$subsetId/$caseId")({
	loader: ({ params }) => {
		const { current, subsetName } = getCase(params);
		return `${current.name} · ${subsetName} · My Cubing Algs`;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData }] }),
	component: CasePage,
});

const neighborClass =
	"card card-side card-border group items-center gap-3 border-base-300 bg-base-100 p-3 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md";

function CasePage() {
	const params = Route.useParams();
	const view = createMemo(() => getCase(params()));
	return (
		<div data-type={view().viewType} class="flex flex-col gap-6">
			<CaseView
				case={view().current}
				viewType={view().viewType}
				subsetName={view().subsetName}
				large
			/>
			<p class="divider my-0 text-xs font-semibold text-base-content/50">
				Case {view().position} of {view().total} in {view().subsetName}
			</p>
			<nav aria-label="Neighbouring cases" class="grid gap-3 sm:grid-cols-2">
				<Show when={view().previous}>
					{(previous) => (
						<Link
							to="/$cubeId/$setId/$subsetId/$caseId"
							params={{ ...params(), caseId: previous().id }}
							class={`${neighborClass} pr-4`}
						>
							<ArrowLeft class="size-4 shrink-0 text-base-content/40 transition-transform group-hover:-translate-x-0.5" />
							<div class="size-12 shrink-0">
								<CubeView algorithm={previous().setup} type={view().viewType} />
							</div>
							<div class="min-w-0">
								<p class="eyebrow">Previous</p>
								<p class="font-display truncate text-lg font-bold tracking-tight">
									{previous().name}
								</p>
							</div>
						</Link>
					)}
				</Show>
				<Show when={view().next}>
					{(next) => (
						<Link
							to="/$cubeId/$setId/$subsetId/$caseId"
							params={{ ...params(), caseId: next().id }}
							class={`${neighborClass} justify-end pl-4 text-right sm:col-start-2`}
						>
							<div class="min-w-0">
								<p class="eyebrow">Next</p>
								<p class="font-display truncate text-lg font-bold tracking-tight">{next().name}</p>
							</div>
							<div class="size-12 shrink-0">
								<CubeView algorithm={next().setup} type={view().viewType} />
							</div>
							<ArrowRight class="size-4 shrink-0 text-base-content/40 transition-transform group-hover:translate-x-0.5" />
						</Link>
					)}
				</Show>
			</nav>
		</div>
	);
}
