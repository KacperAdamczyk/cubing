import { notFound } from "@tanstack/solid-router";

// Match each ID within its parent so a valid case under a different subset is still a 404.
export function byId<T extends { id: string }>(items: readonly T[], id: string) {
	const item = items.find((item) => item.id === id);
	if (!item) throw notFound();
	return item;
}
