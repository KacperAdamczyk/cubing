import { For } from "solid-js";
import { groupNotation } from "#lib/notation/groupNotation.js";
import { tokenizeMoves } from "#lib/notation/tokenizeMoves.js";

function renderMoves(text: string) {
	const tokens = tokenizeMoves(text);
	const moves = tokens.map((token) => {
		if (/^[()[\]]+$/.test(token)) return <span class="text-muted">{token}</span>;
		if (/^[xyz](2'?|'2?)?$/.test(token)) return <i>{token}</i>;
		return token;
	});
	return text.startsWith("(") || text.startsWith("[") ? (
		<span class="whitespace-nowrap">{moves}</span>
	) : (
		moves
	);
}

// Keep triggers together and leave ordinary moves and spaces as copyable text.
export default function AlgorithmNotation(props: { notation: string; class?: string }) {
	const groups = () => groupNotation(props.notation);
	return (
		<span class={`relative cursor-text font-mono select-text ${props.class ?? ""}`}>
			<For each={groups()}>{renderMoves}</For>
		</span>
	);
}
