import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import ThemeToggle from "./ThemeToggle";

it("renders a labeled checkbox and both theme icons before hydration", () => {
	const view = render(() => <ThemeToggle />);
	expect(view.elements('label input[type="checkbox"]')).toMatchObject([
		{ "aria-label": "Toggle theme" },
	]);
	expect(view.elements("input[checked]")).toHaveLength(0);
	expect(view.elements("use").map(({ href }) => href.split("#").at(-1))).toEqual(["sun", "moon"]);
});
