import { For } from "solid-js";
import type { Sticker } from "#lib/cube/types.js";

const colors: Record<Sticker, string> = {
	G: "bg-cube-green",
	R: "bg-cube-red",
	B: "bg-cube-blue",
	O: "bg-cube-orange",
	Y: "bg-cube-yellow",
	W: "bg-cube-white",
	"-": "bg-cube-blank",
};

export default function Stickers(props: { items: Sticker[] }) {
	return (
		<For each={props.items} keyed={false}>
			{(color) => <div class={`sticker ${colors[color()]}`} />}
		</For>
	);
}
