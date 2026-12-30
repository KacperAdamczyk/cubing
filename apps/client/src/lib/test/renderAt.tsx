import type { JSX } from "@solidjs/web";
import { createMemoryHistory, RouterContextProvider, RouterProvider } from "@tanstack/solid-router";
import { getRouter } from "../../router";
import { render } from "./render.js";

/** Load the real route for links, params and search. Omit the view to include the app shell. */
export async function renderAt(url: string, view?: () => JSX.Element) {
	const router = getRouter();
	router.update({ history: createMemoryHistory({ initialEntries: [url] }) });
	await router.load();

	return render(() =>
		view ? (
			<RouterContextProvider router={router}>{view}</RouterContextProvider>
		) : (
			<RouterProvider router={router} />
		),
	);
}
