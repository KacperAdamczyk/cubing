import { Show } from "solid-js";
import { tokenizeMoves } from "#lib/notation/tokenizeMoves.js";

export default function MoveGroup(props: { text: string }) {
	const moves = () =>
		tokenizeMoves(props.text).map((token) => {
			if (/^[()[\]]+$/.test(token)) return <span class="text-muted">{token}</span>;
			if (/^[xyz](2'?|'2?)?$/.test(token)) return <i>{token}</i>;
			return token;
		});

	return (
		<Show when={props.text.startsWith("(") || props.text.startsWith("[")} fallback={moves()}>
			<span class="whitespace-nowrap">{moves()}</span>
		</Show>
	);
}
