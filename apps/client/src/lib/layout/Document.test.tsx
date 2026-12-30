import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import Document from "./Document";

it("renders route metadata and page content in the document shell", async () => {
	const view = await renderAt("/train", () => (
		<Document>
			<main>Practice</main>
		</Document>
	));
	expect(view.elements("html")).toMatchObject([{ lang: "en", "data-theme": "dark" }]);
	expect(view.text("head title")).toBe("Training · My Cubing Algs");
	expect(view.elements('head link[rel="apple-touch-icon"]')).toMatchObject([
		{ href: "/apple-touch-icon.png" },
	]);
	expect(view.text("body main")).toBe("Practice");
});

it("provides light and dark browser colors before hydration", async () => {
	const view = await renderAt("/", () => <Document />);
	expect(view.elements('meta[name="theme-color"]').map((meta) => meta.media)).toEqual([
		"(prefers-color-scheme: dark)",
		"(prefers-color-scheme: light)",
	]);
});
