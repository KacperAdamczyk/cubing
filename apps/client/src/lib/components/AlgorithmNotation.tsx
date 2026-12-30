import { For } from "solid-js";
import { groupNotation } from "#lib/notation/groupNotation.js";
import MoveGroup from "./MoveGroup";

// Keep triggers together and leave ordinary moves and spaces as copyable text.
export default function AlgorithmNotation(props: { notation: string; class?: string }) {
	const groups = () => groupNotation(props.notation);
	return (
		<span class={`relative cursor-text font-mono select-text ${props.class ?? ""}`}>
			<For each={groups()}>{(text) => <MoveGroup text={text} />}</For>
		</span>
	);
}
