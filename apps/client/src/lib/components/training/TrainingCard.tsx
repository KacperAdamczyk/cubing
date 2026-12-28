import Eye from "@lucide/solid/icons/eye";
import { createSignal, Show } from "solid-js";
import type { TrainingEntry } from "#lib/data/types.js";
import AlgorithmsList from "../AlgorithmsList";
import CubeView from "../cube/CubeView";
import SetupMoves from "../SetupMoves";

interface Props {
	entry: TrainingEntry;
	index: number;
	total: number;
}

export default function TrainingCard(props: Props) {
	const [revealed, setRevealed] = createSignal(false);
	const viewType = () => props.entry.set.viewType;

	return (
		<article
			data-type={viewType()}
			class="card card-border @container relative w-full overflow-hidden border-base-300 bg-(--type-tint) shadow-sm"
		>
			<span class="absolute inset-y-0 left-0 w-1.5 bg-(--type-accent)" />
			<div class="flex flex-col gap-5 p-4 pl-6 @md:p-6 @md:pl-8">
				<header class="flex flex-wrap items-center gap-2">
					<span class="badge badge-type badge-sm font-bold">{props.entry.set.name}</span>
					<span class="badge badge-ghost badge-sm font-semibold">{props.entry.subset.name}</span>
					<span class="ml-auto text-sm font-semibold text-base-content/50 tabular-nums">
						{props.index + 1} / {props.total}
					</span>
				</header>
				<div class="flex flex-col items-center gap-5 @md:flex-row @md:items-start @md:gap-8">
					<div class="size-44 shrink-0 @md:size-52 @2xl:size-60">
						<CubeView algorithm={props.entry.case.setup} type={viewType()} />
					</div>
					<div class="flex w-full min-w-0 flex-1 flex-col gap-4">
						<SetupMoves setup={props.entry.case.setup} training />
						<Show
							when={revealed()}
							fallback={
								<div class="card card-dash flex-1 items-center justify-center gap-3 border-base-content/20 px-4 py-8 text-center">
									<button type="button" class="btn btn-primary" onClick={() => setRevealed(true)}>
										<Eye class="size-4" aria-hidden="true" />
										Reveal solution
									</button>
									<p class="text-xs text-base-content/55">
										Set up the case, recall the alg, then check yourself.
									</p>
								</div>
							}
						>
							<div class="flex flex-col gap-3">
								<h2 class="font-display text-center text-2xl font-extrabold tracking-tight @md:text-left @2xl:text-3xl">
									{props.entry.case.name}
								</h2>
								<AlgorithmsList case={props.entry.case} viewType={viewType()} />
							</div>
						</Show>
					</div>
				</div>
			</div>
		</article>
	);
}
