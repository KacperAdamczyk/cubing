import CircleAlert from "@lucide/solid/icons/circle-exclamation-point";
import ShieldCheck from "@lucide/solid/icons/shield-check";
import { createMemo, Show } from "solid-js";
import { isAlgorithmCorrect } from "#lib/cube/isAlgorithmCorrect.js";
import type { ViewType } from "#lib/data/types.js";

interface Props {
	algorithm: string;
	setup: string;
	onlyError?: boolean;
	viewType: ViewType;
}

export default function AlgorithmVerifier(props: Props) {
	const correct = createMemo(() =>
		isAlgorithmCorrect(props.setup, props.algorithm, props.viewType),
	);
	const verdict = () => (correct() ? "Algorithm is good" : "Algorithm is bad");
	return (
		<Show when={!props.onlyError || !correct()}>
			<span
				role="img"
				aria-label={verdict()}
				data-tip={verdict()}
				class={
					correct()
						? "tooltip tooltip-left tooltip-success text-success"
						: "tooltip tooltip-left tooltip-error text-error"
				}
			>
				<Show when={correct()} fallback={<CircleAlert class="size-4" />}>
					<ShieldCheck class="size-4" />
				</Show>
			</span>
		</Show>
	);
}
