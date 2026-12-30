import { expect, it } from "vitest";
import { parseStep } from "./parseStep.js";

it("converts the 1-based step to a clamped 0-based index", () => {
	expect(parseStep({ step: 2 }, 3)).toBe(1);
	expect(parseStep({ step: 9 }, 3)).toBe(2);
	expect(parseStep({ step: 0 }, 3)).toBe(0);
	expect(parseStep({ step: -1 }, 3)).toBe(0);
});

it("starts at zero for a missing step or an empty session", () => {
	expect(parseStep({}, 3)).toBe(0);
	expect(parseStep({ step: 2 }, 0)).toBe(0);
});
