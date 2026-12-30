import { defaultStringifySearch, type SearchSerializer } from "@tanstack/solid-router";

// Keep commas readable in shared links while preserving the router's escaping.
export const stringifySearch: SearchSerializer = (search) =>
	defaultStringifySearch(search).replaceAll("%2C", ",");
