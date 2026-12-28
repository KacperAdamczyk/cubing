import { algorithmToFaces, Color, Face as CubeFace, getAdjacentPieces } from "cube";
import { createMemo, Show } from "solid-js";
import type { ViewType } from "#lib/data/types.js";
import F2L from "./F2L";
import Face from "./Face";

interface Props {
	algorithm: string;
	type: ViewType;
}

const ollMask = [Color.B, Color.G, Color.O, Color.R, Color.W];

function LastLayer(props: Props) {
	const faces = createMemo(() =>
		algorithmToFaces({ algorithm: props.algorithm, orientation: { U: Color.Y, F: Color.G } }),
	);
	return (
		<Face
			face={faces().U}
			adjacentPieces={getAdjacentPieces(faces(), CubeFace.U)}
			maskedColors={props.type === "OLL" ? ollMask : []}
		/>
	);
}

export default function CubeView(props: Props) {
	return (
		<Show when={props.type === "F2L"} fallback={<LastLayer {...props} />}>
			<F2L algorithm={props.algorithm} />
		</Show>
	);
}
