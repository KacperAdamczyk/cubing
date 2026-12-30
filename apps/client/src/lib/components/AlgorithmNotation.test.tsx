import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import AlgorithmNotation from "./AlgorithmNotation";

it("keeps normalized notation copyable across triggers and adjustments", () => {
	const view = render(() => <AlgorithmNotation notation="  y  ( R  U R' ) [ U2 ] F  " />);
	expect(view.text(".font-mono")).toBe("y (R U R') [U2] F");
	expect(view.elements(".whitespace-nowrap")).toHaveLength(2);
});

it("renders supplied text literally and forwards the caller's class", () => {
	const view = render(() => <AlgorithmNotation notation="R <b>U</b>" class="notation" />);
	expect(view.text(".notation")).toContain("R &lt;b");
	expect(view.elements("b")).toHaveLength(0);
});
