import { expect, it } from "vitest";
import type { Algorithm } from "#lib/data/types.js";
import { render } from "#lib/test/render.js";
import AlgorithmRow from "./AlgorithmRow";

const algorithm: Algorithm = {
	id: "one",
	rotations: "R U R'",
	mnemonics: "Lift and return",
	description: "Use the right hand",
	correct: true,
};

it("shows moves, notes and verdict for a full alternative", () => {
	const view = render(() => <AlgorithmRow algorithm={algorithm} isMain={false} />);
	expect(view.text(".eyebrow")).toBe("Alternative");
	expect(view.text(".font-mono")).toBe(algorithm.rotations);
	expect(view.text("p")).toContain(algorithm.mnemonics);
	expect(view.text("p")).toContain(algorithm.description);
	expect(view.elements('[aria-label="Algorithm is good"]')).toHaveLength(1);
});

it("retains the main notes in compact mode and skips the success badge", () => {
	const view = render(() => <AlgorithmRow algorithm={algorithm} isMain slim />);
	expect(view.text("p")).toContain(algorithm.description);
	expect(view.elements(".eyebrow")).toHaveLength(0);
	expect(view.elements('[role="img"]')).toHaveLength(0);
});

it("keeps a failed verdict visible even on a compact alternative", () => {
	const view = render(() => (
		<AlgorithmRow algorithm={{ ...algorithm, correct: false }} isMain={false} slim />
	));
	expect(view.text(".eyebrow")).toBe("Alt");
	expect(view.elements("p")).toHaveLength(0);
	expect(view.elements('[aria-label="Algorithm is bad"]')).toHaveLength(1);
});
