import * as repo from "#lib/server/repository.js";
import type { EntryGenerator } from "./$types.js";

export const prerender = true;

export const entries: EntryGenerator = () =>
	repo.getSets().map((set) => ({ cubeId: set.cubeId, setId: set.id }));
