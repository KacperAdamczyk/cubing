import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";

it("exposes the search shortcut and the mobile close control", async () => {
	const view = await renderAt("/");
	expect(view.elements('aside input[type="search"]')).toMatchObject([
		{ "aria-label": "Search cases", "aria-keyshortcuts": "/" },
	]);
	expect(view.elements('aside button[aria-label="Close sidebar"]')).toHaveLength(1);
});

it("marks training as active for a session and keeps the library reachable", async () => {
	const view = await renderAt("/train/session?cases=Ua");
	expect(view.text('aside nav[aria-label="Main"] a[aria-current="page"]')).toBe("Training");
	expect(view.text('aside nav[aria-label="Main"] a[href="/"]')).toBe("Library");
	expect(view.text('nav[aria-label="Algorithm sets"] a[href="/3x3"]')).toBe("3×3 Cube");
});
