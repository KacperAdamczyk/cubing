import { createMemo, For, Show } from "solid-js";
import type { Case, ViewType } from "#lib/data/types.js";
import AlgorithmView from "./AlgorithmView";

interface Props {
	case: Case;
	slim?: boolean;
	viewType: ViewType;
}

const slimLimit = 3;

export default function AlgorithmsList(props: Props) {
	const ordered = createMemo(() => {
		const { algorithms, defaultAlgorithmId } = props.case;
		const main = algorithms.find((a) => a.id === defaultAlgorithmId);
		return main ? [main, ...algorithms.filter((a) => a !== main)] : algorithms;
	});
	const visible = createMemo(() => (props.slim ? ordered().slice(0, slimLimit) : ordered()));

	return (
		<div class="flex flex-col gap-2">
			<For each={visible()}>
				{(algorithm, index) => (
					<AlgorithmView
						setup={props.case.setup}
						algorithm={algorithm}
						slim={props.slim}
						viewType={props.viewType}
						isMain={index() === 0}
					/>
				)}
			</For>
			<Show when={visible().length < ordered().length}>
				<span class="badge badge-soft badge-sm self-center font-semibold text-base-content/60">
					+{ordered().length - visible().length} more
				</span>
			</Show>
		</div>
	);
}
