import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import Icon from "./Icon";

it("references the requested sprite symbol and stays hidden from screen readers", () => {
	const view = render(() => <Icon name="arrow-left" class="size-4" />);
	expect(view.elements("svg")).toMatchObject([{ "aria-hidden": "true", class: "size-4" }]);
	expect(view.elements("use")[0].href).toMatch(/icons\.svg.*#arrow-left$/);
});
