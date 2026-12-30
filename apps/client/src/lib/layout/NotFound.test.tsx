import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import NotFound from "./NotFound";

it("offers a route back to the algorithm library", async () => {
	const view = await renderAt("/", () => <NotFound />);
	expect(view.text("h1")).toBe("Page not found");
	expect(view.text('a[href="/"]')).toBe("Browse algorithms");
});

it("handles an existing case under the wrong subset", async () => {
	const view = await renderAt("/3x3/PLL/Edges-Only/Aa");
	expect(view.text("main h1")).toBe("Page not found");
	expect(view.elements("main article")).toHaveLength(0);
});
