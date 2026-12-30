import { inCatalogOrder } from "./inCatalogOrder.js";

/** Picker edits always use catalog order, regardless of click order. */
export const toggleIds = (
	selected: ReadonlySet<string>,
	ids: readonly string[],
	checked: boolean,
): string[] => {
	const next = new Set(selected);
	for (const id of ids) {
		if (checked) next.add(id);
		else next.delete(id);
	}
	return inCatalogOrder(next);
};
