import * as repo from "#lib/server/repository.js";
import type { EntryGenerator } from "./$types.js";

export const prerender = true;

export const entries: EntryGenerator = () =>
	repo.getSets().flatMap((set) =>
		repo.getSetSubsets(set.id).flatMap((subset) =>
			repo.getSubsetCases(subset.id).map((c) => ({
				cubeId: set.cubeId,
				setId: set.id,
				subsetId: subset.id,
				caseId: c.id,
			})),
		),
	);
