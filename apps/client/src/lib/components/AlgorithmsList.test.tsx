import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import AlgorithmsList from "./AlgorithmsList";

const algorithms = ["R", "U", "L", "F", "B"].map((rotations) => ({
	id: rotations,
	rotations,
	correct: true,
	description: null,
	mnemonics: null,
}));

it("keeps the first algorithm as the main one and shows every alternative", () => {
	const view = render(() => <AlgorithmsList algorithms={algorithms} />);
	expect(view.text(".font-mono")).toBe("R U L F B");
	expect(view.elements(".eyebrow")).toHaveLength(4);
	expect(view.elements(".badge")).toHaveLength(0);
});

it("limits compact lists to three algorithms and reports how many remain", () => {
	const view = render(() => <AlgorithmsList algorithms={algorithms} slim />);
	expect(view.text(".font-mono")).toBe("R U L");
	expect(view.text(".badge")).toBe("+2 more");
});

it("omits the overflow badge when all algorithms fit", () => {
	const view = render(() => <AlgorithmsList algorithms={algorithms.slice(0, 3)} slim />);
	expect(view.elements(".badge")).toHaveLength(0);
});
