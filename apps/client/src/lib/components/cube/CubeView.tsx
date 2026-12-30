import { For, Show } from "solid-js";
import type { Diagram, Sticker } from "#lib/cube/types.js";
import styles from "./CubeView.module.css";

const colors: Record<Sticker, string> = {
	G: "bg-cube-green",
	R: "bg-cube-red",
	B: "bg-cube-blue",
	O: "bg-cube-orange",
	Y: "bg-cube-yellow",
	W: "bg-cube-white",
	"-": "bg-cube-blank",
};

function Stickers(props: { items: Sticker[] }) {
	return (
		<For each={props.items} keyed={false}>
			{(color) => <div class={`sticker ${colors[color()]}`} />}
		</For>
	);
}

export default function CubeView(props: { diagram: Diagram }) {
	return (
		<Show
			when={props.diagram.sides}
			fallback={
				<div class={styles.layer}>
					<Stickers items={props.diagram.top} />
				</div>
			}
		>
			{(sides) => (
				<div class={styles.scene}>
					<div class={styles.stage}>
						<div class={styles.cube}>
							<div class={`${styles.face} ${styles.top}`}>
								<Stickers items={props.diagram.top} />
							</div>
							<div class={`${styles.face} ${styles.front}`}>
								<Stickers items={sides().front} />
							</div>
							<div class={`${styles.face} ${styles.right}`}>
								<Stickers items={sides().right} />
							</div>
						</div>
					</div>
				</div>
			)}
		</Show>
	);
}
