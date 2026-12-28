import Shuffle from "@lucide/solid/icons/shuffle";
import AlgorithmNotation from "./AlgorithmNotation";

export default function SetupMoves(props: { setup: string; training?: boolean }) {
	return (
		<p class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-field border border-dashed border-base-content/15 px-3 py-2 @md:justify-start">
			<span class="eyebrow flex items-center gap-1.5">
				<Shuffle class="size-3.5" aria-hidden="true" />
				Setup
			</span>
			<AlgorithmNotation
				notation={props.setup}
				class={props.training ? "text-base text-base-content/80" : "text-sm text-base-content/70"}
			/>
		</p>
	);
}
