import { algorithmToFaces, Color, type ColorOrientation } from "cube";
import { createMemo } from "solid-js";
import styles from "./F2L.module.css";
import Face from "./Face";

interface Props {
	algorithm: string;
	maskedColors?: Color[];
	orientation?: ColorOrientation;
}

const f2lMask = [Color.Y, Color.B, Color.O];

export default function F2L(props: Props) {
	const faces = createMemo(() =>
		algorithmToFaces({
			algorithm: props.algorithm,
			orientation: props.orientation ?? { U: Color.Y, F: Color.R },
		}),
	);
	const mask = () => props.maskedColors ?? f2lMask;

	return (
		<div class={styles.scene}>
			<div class={styles.stage}>
				<div class={styles.cube}>
					<div class={`${styles.face} ${styles.top}`}>
						<Face face={faces().U} maskedColors={mask()} />
					</div>
					<div class={`${styles.face} ${styles.front}`}>
						<Face face={faces().F} maskedColors={mask()} />
					</div>
					<div class={`${styles.face} ${styles.right}`}>
						<Face face={faces().R} maskedColors={mask()} />
					</div>
				</div>
			</div>
		</div>
	);
}
