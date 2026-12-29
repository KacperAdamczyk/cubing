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
		<article data-type={viewType()} class="panel @container">
			<header class="flex flex-wrap items-center gap-2 border-b border-base-300 p-4 text-sm sm:px-7 sm:py-5">
				<span class="badge badge-type font-semibold">{props.entry.set.name}</span>
				<span class="font-medium">{props.entry.subset.name}</span>
				<span class="ml-auto text-muted tabular-nums">
					Case {props.index + 1} of {props.total}
				</span>
			</header>
			<div class="flex flex-col items-center gap-6 p-5 @xl:flex-row @xl:gap-8 @xl:p-7 @4xl:gap-12 @4xl:p-10">
				<div class="grid w-full shrink-0 place-items-center rounded-field bg-radial from-(--type-soft) to-transparent py-2 @xl:w-2/5 @xl:py-8">
					<div class="diagram size-40 @md:size-44 @2xl:size-52 @4xl:size-60">
						<CubeView algorithm={props.entry.case.setup} type={viewType()} />
					</div>
				</div>
				<div class="flex w-full min-w-0 flex-1 flex-col gap-5">
					<SetupMoves setup={props.entry.case.setup} training />
					<Show
						when={revealed()}
						fallback={
							<div class="flex flex-col items-start gap-4 border-t border-base-300 pt-5">
								<p class="text-sm text-muted sm:text-base">
									Try solving the case before you check the moves.
								</p>
								<button
									type="button"
									class="btn btn-primary h-11 w-full @xl:w-auto"
									onClick={() => setRevealed(true)}
								>
									<Eye class="size-4" aria-hidden="true" />
									Reveal solution
								</button>
							</div>
						}
					>
						<div class="flex flex-col gap-3 border-t border-base-300 pt-4" aria-live="polite">
							<h2 class="text-2xl font-semibold tracking-tight @2xl:text-3xl">
								{props.entry.case.name}
							</h2>
							<AlgorithmsList case={props.entry.case} viewType={viewType()} />
						</div>
					</Show>
				</div>
			</div>
		</article>
	);
}
