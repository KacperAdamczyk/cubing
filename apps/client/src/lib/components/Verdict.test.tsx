import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import Verdict from "./Verdict";

it.each([
	{ correct: true, label: "Algorithm is good", icon: "shield-check" },
	{ correct: false, label: "Algorithm is bad", icon: "circle-exclamation-point" },
])("announces $label and shows its matching icon", ({ correct, label, icon }) => {
	const view = render(() => <Verdict correct={correct} />);
	expect(view.elements('[role="img"]')).toMatchObject([{ "aria-label": label, "data-tip": label }]);
	expect(view.elements("use")[0].href).toMatch(new RegExp(`#${icon}$`));
});
