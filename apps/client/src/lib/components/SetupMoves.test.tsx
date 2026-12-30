import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import SetupMoves from "./SetupMoves";

it("labels the setup separately from the moves", () => {
	const view = render(() => <SetupMoves setup="R ( U R' )" />);
	expect(view.text(".eyebrow")).toBe("Setup");
	expect(view.text(".font-mono")).toBe("R (U R')");
});

it("emphasizes the setup in the training card", () => {
	const view = render(() => <SetupMoves setup="F2" training />);
	expect(view.text(".font-mono.text-lg")).toBe("F2");
});
