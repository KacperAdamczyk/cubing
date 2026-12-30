import { createRootRoute } from "@tanstack/solid-router";
import favicon from "#lib/assets/favicon.svg";
import AppLayout from "#lib/layout/AppLayout.js";
import Document from "#lib/layout/Document.js";
import NotFound from "#lib/layout/NotFound.js";
import stylesheet from "../layout.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "My Cubing Algs" },
		],
		links: [
			{ rel: "icon", type: "image/svg+xml", href: favicon },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{ rel: "stylesheet", href: stylesheet },
		],
	}),
	shellComponent: Document,
	component: AppLayout,
	notFoundComponent: NotFound,
});
