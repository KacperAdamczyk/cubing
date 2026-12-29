import { For } from "solid-js";

interface Props {
	notation: string;
	class?: string;
}

function tokenClass(token: string) {
	if (/^[()[\]]+$/.test(token)) return "text-muted";
	if (/^[xyz](2'?|'2?)?$/.test(token)) return "italic";
}

// Keep parenthesized triggers and bracketed moves on one line. The spaces
// between tokens and groups are real text so the notation can be copied.
export default function AlgorithmNotation(props: Props) {
	const groups = () => props.notation.trim().match(/\([^)]*\)|\[[^\]]*\]|\S+/g);
	return (
		<span class={`relative cursor-text font-mono select-text ${props.class ?? ""}`}>
			<For each={groups()}>
				{(group, index) => (
					<>
						{index() > 0 && " "}
						<span class="whitespace-nowrap">
							<For
								each={group
									.replace(/([([])\s+|\s+([)\]])/g, "$1$2")
									.match(/[()[\]]+|[^\s()[\]]+|\s+/g)}
							>
								{(token) => (token.trim() ? <span class={tokenClass(token)}>{token}</span> : " ")}
							</For>
						</span>
					</>
				)}
			</For>
		</span>
	);
}
