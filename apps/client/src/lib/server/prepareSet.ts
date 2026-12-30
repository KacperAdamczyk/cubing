import { diagramFor } from "#lib/cube/diagramFor.js";
import { prepareCase } from "./prepareCase.js";
import type { StoredSet } from "./readCatalog.js";

export function prepareSet({ id, name, cubeId, viewType, subsets }: StoredSet) {
	return {
		id,
		name,
		cubeId,
		viewType,
		subsets: subsets.map(({ previewAlgorithm, cases, ...subset }) => ({
			...subset,
			preview: previewAlgorithm ? diagramFor(previewAlgorithm, viewType) : null,
			cases: cases.map((item) => prepareCase(item, viewType)),
		})),
	};
}
