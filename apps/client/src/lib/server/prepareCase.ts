import { diagramFor } from "#lib/cube/diagramFor.js";
import { isAlgorithmCorrect } from "#lib/cube/isAlgorithmCorrect.js";
import type { StoredCase, StoredSet } from "./readCatalog.js";

export function prepareCase({ algorithms, ...item }: StoredCase, stage: StoredSet["viewType"]) {
	const main = algorithms.find((a) => a.id === item.defaultAlgorithmId);
	const ordered = main ? [main, ...algorithms.filter((a) => a !== main)] : algorithms;
	return {
		...item,
		diagram: diagramFor(item.setup, stage),
		algorithms: ordered.map(({ id, rotations, mnemonics, description }) => ({
			id,
			rotations,
			mnemonics,
			description,
			correct: isAlgorithmCorrect(item.setup, rotations, stage),
		})),
	};
}
