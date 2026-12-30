import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import MoveGroup from "./MoveGroup";

it("marks whole-cube rotations while leaving regular moves as plain text", () => {
	const view = render(() => <MoveGroup text="R y2' x' z2 Rw" />);
	expect(view.text("i")).toBe("y2' x' z2");
	expect(view.elements("i")).toHaveLength(3);
	expect(view.elements(".whitespace-nowrap")).toHaveLength(0);
});

it.each(["(R U R')", "[U2]"])("keeps %s together with both delimiters", (text) => {
	const view = render(() => <MoveGroup text={text} />);
	expect(view.text(".whitespace-nowrap")).toBe(text);
	expect(view.text(".text-muted")).toBe(`${text[0]} ${text.at(-1)}`);
});
