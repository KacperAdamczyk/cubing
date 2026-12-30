import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";

it("wraps the matched page in the main content area alongside the sidebar", async () => {
	const view = await renderAt("/train");
	expect(view.text("main h1")).toBe("Algorithm training");
	expect(view.elements("#sidebar aside")).toHaveLength(1);
	expect(view.elements('header nav[aria-label="Breadcrumbs"]')).toHaveLength(1);
});

it("starts with the desktop sidebar expanded and the mobile drawer closed", async () => {
	const view = await renderAt("/");
	expect(view.elements('button[aria-label="Open sidebar"]')).toMatchObject([
		{ "aria-controls": "sidebar", "aria-expanded": "false" },
	]);
	expect(view.elements('button[aria-label="Toggle sidebar"]')).toMatchObject([
		{ "aria-controls": "sidebar", "aria-expanded": "true" },
	]);
	expect(view.elements("input#app-drawer[checked]")).toHaveLength(0);
	expect(view.elements('label[for="app-drawer"]')).toHaveLength(2);
});
