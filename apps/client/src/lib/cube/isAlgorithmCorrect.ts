import { applyMoves, isStageSolved, movesFromString, type SolveStage } from "cube";

/** A setup and its solution must each be valid notation on their own. */
export function isAlgorithmCorrect(setup: string, algorithm: string, stage: SolveStage): boolean {
	try {
		const moves = [
			...movesFromString(setup, { strict: true }),
			...movesFromString(algorithm, { strict: true }),
		];
		return isStageSolved(applyMoves(moves), stage);
	} catch (error) {
		if (error instanceof SyntaxError) return false;
		throw error;
	}
}
