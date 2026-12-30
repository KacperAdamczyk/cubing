import { Show } from "solid-js";
import type { Diagram } from "#lib/cube/types.js";
import styles from "./CubeView.module.css";
import Stickers from "./Stickers";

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
