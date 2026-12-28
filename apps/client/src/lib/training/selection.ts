import { defaultStringifySearch, type SearchSerializer } from "@tanstack/solid-router";
import type { Cube, TrainingEntry } from "#lib/data/types.js";

/** Both trainer routes use the same shareable search, e.g. ?cases=Ua,Ub,H&step=2. */
export interface TrainingSearch {
	cases?: string;
	step?: number;
}

// Repeated query parameters use the first value, as in URLSearchParams.get.
const first = (value: unknown): unknown => (Array.isArray(value) ? value[0] : value);

export function validateTrainingSearch(search: Record<string, unknown>): TrainingSearch {
	const cases = first(search.cases);
	const step = first(search.step);
	const position =
		typeof step === "string" || typeof step === "number"
			? Number.parseInt(String(step), 10)
			: Number.NaN;
	return {
		cases: typeof cases === "string" ? cases : undefined,
		step: Number.isFinite(position) ? position : undefined,
	};
}

/** De-duplicate case IDs in URL order and ignore blanks. */
export const parseCaseIds = ({ cases }: TrainingSearch) => [
	...new Set(
		(cases ?? "")
			.split(",")
			.map((id) => id.trim())
			.filter(Boolean),
	),
];

/** Convert a one-based URL step to a valid zero-based index. */
export const parseStep = ({ step = 1 }: TrainingSearch, total: number) =>
	Math.max(0, Math.min(step - 1, total - 1));

export const trainingSearch = (ids: readonly string[], index = 0): TrainingSearch => ({
	cases: ids.length ? ids.join(",") : undefined,
	step: index > 0 ? index + 1 : undefined,
});

// Keep commas readable in shared links while preserving the router's escaping.
export const stringifySearch: SearchSerializer = (search) =>
	defaultStringifySearch(search).replaceAll("%2C", ",");

/** Every case of the tree with its ancestors, in tree (= catalogue) order. */
export const flattenTree = (tree: readonly Cube[]): TrainingEntry[] =>
	tree.flatMap((cube) =>
		cube.sets.flatMap((set) =>
			set.subsets.flatMap((subset) => subset.cases.map((c) => ({ cube, set, subset, case: c }))),
		),
	);

/**
 * Resolves selected ids against the tree, keeping the ids' order and silently
 * dropping any id the catalogue no longer has (a stale or mistyped URL).
 */
export const resolveEntries = (
	entries: readonly TrainingEntry[],
	ids: readonly string[],
): TrainingEntry[] => {
	const byId = new Map(entries.map((entry) => [entry.case.id, entry]));
	return ids.flatMap((id) => byId.get(id) ?? []);
};

/**
 * Adds (`checked`) or removes a group of ids and returns the new selection in
 * tree order, so toggling a subset, a set or single cases always yields the
 * same canonical URL regardless of click order.
 */
export const toggleIds = (
	order: readonly string[],
	selected: ReadonlySet<string>,
	ids: readonly string[],
	checked: boolean,
): string[] => {
	const next = new Set(selected);
	for (const id of ids) {
		if (checked) next.add(id);
		else next.delete(id);
	}
	return order.filter((id) => next.has(id));
};
