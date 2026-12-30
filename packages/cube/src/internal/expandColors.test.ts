import { expect, test } from "vitest";
import { Color } from "../colorSchemes.js";
import { expandColors } from "./expandColors.js";

test("with yellow on top, blue in front puts red on the right", () => {
	expect(expandColors({ U: Color.Y, F: Color.B })).toEqual({
		U: Color.Y,
		D: Color.W,
		F: Color.B,
		B: Color.G,
		L: Color.O,
		R: Color.R,
	});
});

test("rejects opposite and unknown colors from untyped callers", () => {
	for (const orientation of [
		{ U: Color.B, F: Color.G },
		{ U: "?", F: Color.R },
	]) {
		expect(() => Reflect.apply(expandColors, undefined, [orientation])).toThrow(RangeError);
	}
});
