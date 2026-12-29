import Shuffle from "@lucide/solid/icons/shuffle";
import AlgorithmNotation from "./AlgorithmNotation";

export default function SetupMoves(props: { setup: string; training?: boolean }) {
	return (
		<p
			class={[
				"flex flex-wrap items-baseline gap-x-3 gap-y-1",
				props.training ? "flex-col gap-2" : "border-t border-base-300 pt-3",
			]}
		>
			<span class="eyebrow flex items-center gap-1.5">
				<Shuffle class="size-3.5" aria-hidden="true" />
				Setup
			</span>
			<AlgorithmNotation
				notation={props.setup}
				class={
					props.training ? "text-lg leading-relaxed font-medium @2xl:text-xl" : "text-sm text-muted"
				}
			/>
		</p>
	);
}
