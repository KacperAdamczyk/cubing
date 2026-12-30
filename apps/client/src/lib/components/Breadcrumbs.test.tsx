import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";

it("links to each ancestor and marks the current case as text", async () => {
	const view = await renderAt("/3x3/PLL/Edges-Only/Ua");
	expect(view.elements('nav[aria-label="Breadcrumbs"] a').map((link) => link.href)).toEqual([
		"/",
		"/3x3",
		"/3x3/PLL",
		"/3x3/PLL/Edges-Only",
	]);
	expect(view.text('nav[aria-label="Breadcrumbs"] li[aria-current="page"]')).toBe("Ua");
});

it("carries the training search back to the picker", async () => {
	const view = await renderAt("/train/session?cases=Ua,Ub&step=2");
	expect(view.elements('nav[aria-label="Breadcrumbs"] a')).toMatchObject([
		{ href: "/" },
		{ href: "/train?cases=Ua,Ub&amp;step=2" },
	]);
});

it("shows the brand link at the root when there is no parent", async () => {
	const view = await renderAt("/");
	expect(view.text('header a[href="/"]')).toBe("My Cubing Algs");
	expect(view.text('nav[aria-label="Breadcrumbs"]')).toBe("Algorithms");
});
