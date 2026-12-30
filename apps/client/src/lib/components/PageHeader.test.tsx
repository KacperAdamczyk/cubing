import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import PageHeader from "./PageHeader";

it("displays the heading and supplied stats without optional details", () => {
	const view = render(() => <PageHeader title="Library" stats={["4 cases", "2 sets"]} />);
	expect(view.text("h1")).toBe("Library");
	expect(view.text("ul li")).toBe("4 cases 2 sets");
	expect(view.elements('header[data-type="all"]')).toHaveLength(1);
	expect(view.elements("p")).toHaveLength(0);
});

it("adds the set context, description and accent for a stage", () => {
	const view = render(() => (
		<PageHeader
			title="Edges"
			eyebrow="3x3 · PLL"
			viewType="PLL"
			description="Swap edges"
			stats={[]}
		/>
	));
	expect(view.text('header[data-type="PLL"] > p:first-child')).toBe("3x3 · PLL");
	expect(view.text("p")).toContain("Swap edges");
	expect(view.elements("li")).toHaveLength(0);
});
