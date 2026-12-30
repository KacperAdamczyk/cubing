import { expect, it } from "vitest";
import { count } from "./count.js";

it.each([
	[0, "case", "0 cases"],
	[1, "set", "1 set"],
	[2, "algorithm", "2 algorithms"],
])("formats %i %s", (amount, noun, expected) => {
	expect(count(amount, noun)).toBe(expected);
});
