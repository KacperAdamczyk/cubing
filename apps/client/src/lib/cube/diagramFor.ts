import { algorithmToFaces, Color, Face, getAdjacentPieces, type SolveStage } from "cube";
import { f2lFace } from "./f2lFace.js";
import type { Diagram } from "./types.js";

export function diagramFor(algorithm: string, stage: SolveStage): Diagram {
	if (stage === "F2L") {
		const { U, F, R } = algorithmToFaces({ algorithm, orientation: { U: Color.Y, F: Color.R } });
		return { top: f2lFace(U), sides: { front: f2lFace(F), right: f2lFace(R) } };
	}

	const faces = algorithmToFaces({ algorithm, orientation: { U: Color.Y, F: Color.G } });
	const { Top, Left, Right, Bottom } = getAdjacentPieces(faces, Face.U);
	const stickers = [...Top, ...faces.U.flatMap((row, i) => [Left[i], ...row, Right[i]]), ...Bottom];
	return { top: stage === "OLL" ? stickers.map((c) => (c === Color.Y ? c : "-")) : stickers };
}
