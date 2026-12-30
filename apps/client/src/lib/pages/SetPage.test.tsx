import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import SetPage from "./SetPage";

it.each([
	{ id: "OLL", label: "Orientation of the Last Layer" },
	{ id: "PLL", label: "Permutation of the Last Layer" },
])("limits previews and cases to the $id set", async ({ id, label }) => {
	const view = await renderAt(`/3x3/${id}`, () => <SetPage />);
	expect(view.text("h1")).toBe(id);
	expect(view.text("header p")).toContain(`3x3 · ${label}`);
	expect(view.elements('nav[aria-label="Subsets"] a[aria-current="page"]')).toMatchObject([
		{ href: `/3x3/${id}` },
	]);
	const cases = view.elements("article");
	expect(cases.length).toBeGreaterThan(0);
	expect(cases.every((item) => item["data-type"] === id)).toBe(true);
});
