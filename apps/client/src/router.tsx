import { createRouter } from "@tanstack/solid-router";
import { stringifySearch } from "#lib/training/stringifySearch.js";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		stringifySearch,
	});
}

declare module "@tanstack/solid-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
