import Lightbulb from "lucide-solid/icons/lightbulb";
import { Show } from "solid-js";
import type { Algorithm, ViewType } from "#lib/data/types.js";
import AlgorithmNotation from "./AlgorithmNotation";
import AlgorithmVerifier from "./AlgorithmVerifier";

interface Props {
	setup: string;
	algorithm: Algorithm;
	isMain?: boolean;
	slim?: boolean;
	viewType: ViewType;
}

export default function AlgorithmView(props: Props) {
	const hasNotes = () =>
		(!props.slim || props.isMain) && (props.algorithm.mnemonics || props.algorithm.description);
	return (
		<div
			class={`flex flex-col rounded-field border ${
				props.isMain
					? "border-(--type-accent)/40 bg-base-200/60 shadow-xs"
					: "border-base-300 bg-base-200/30"
			}`}
		>
			<p class="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-3 py-2.5 text-center">
				<AlgorithmNotation
					notation={props.algorithm.rotations}
					class={
						props.isMain ? "text-lg font-bold @md:text-xl @2xl:text-2xl" : "text-sm @md:text-base"
					}
				/>
				<AlgorithmVerifier
					algorithm={props.algorithm.rotations}
					setup={props.setup}
					onlyError={props.slim}
					viewType={props.viewType}
				/>
			</p>
			<Show when={hasNotes()}>
				<div class="flex flex-col gap-1 border-t border-base-content/10 px-3 py-2 text-left">
					<Show when={props.algorithm.mnemonics}>
						<p class="flex items-start gap-2 text-sm text-base-content/75">
							<Lightbulb class="mt-0.5 size-4 shrink-0 text-(--type-accent)" />
							<span>{props.algorithm.mnemonics}</span>
						</p>
					</Show>
					<Show when={props.algorithm.description}>
						<p
							class="text-xs text-base-content/45"
							classList={{ "pl-6": !!props.algorithm.mnemonics }}
						>
							{props.algorithm.description}
						</p>
					</Show>
				</div>
			</Show>
		</div>
	);
}
