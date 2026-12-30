import type { Cube } from "./createCube.js";
import { isFaceUniform } from "./internal/isFaceUniform.js";
import { isCubeSolved } from "./isCubeSolved.js";
import { toFaceGrids } from "./toFaceGrids.js";

export type SolveStage = "F2L" | "OLL" | "PLL";

/** Check the requested stage and all preceding layers, with the last layer on top. */
export function isStageSolved(cube: Cube, stage: SolveStage): boolean {
	if (stage === "PLL") return isCubeSolved(cube);
	if (stage !== "F2L" && stage !== "OLL") throw new RangeError(`Invalid solve stage: ${stage}`);

	const { U, D, F, B, L, R } = toFaceGrids(cube);
	const firstTwoLayers =
		isFaceUniform(D) &&
		[F, B, L, R].every(
			(side) =>
				side[1].every((sticker) => sticker === side[1][1]) &&
				side[2].every((sticker) => sticker === side[1][1]),
		);
	return firstTwoLayers && (stage === "F2L" || isFaceUniform(U));
}
