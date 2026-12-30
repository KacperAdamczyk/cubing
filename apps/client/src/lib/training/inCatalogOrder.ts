import { caseIds } from "./caseIndex.js";

/** Only known selections can be offered for a new training session. */
export const inCatalogOrder = (selected: ReadonlySet<string>) =>
	caseIds.filter((id) => selected.has(id));
