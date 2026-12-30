import { For, Show } from "solid-js";
import type { Algorithm } from "#lib/data/types.js";
import AlgorithmRow from "./AlgorithmRow";

const slimLimit = 3;

export default function AlgorithmsList(props: { algorithms: Algorithm[]; slim?: boolean }) {
	const visible = () => (props.slim ? props.algorithms.slice(0, slimLimit) : props.algorithms);
	return (
		<div class="flex flex-col gap-2">
			<For each={visible()}>
				{(algorithm, index) => (
					<AlgorithmRow algorithm={algorithm} slim={props.slim} isMain={index() === 0} />
				)}
			</For>
			<Show when={props.slim && props.algorithms.length > slimLimit}>
				<span class="badge badge-soft badge-sm self-center font-semibold text-base-content/60">
					+{props.algorithms.length - slimLimit} more
				</span>
			</Show>
		</div>
	);
}
