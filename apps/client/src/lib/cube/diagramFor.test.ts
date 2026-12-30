import { describe, expect, expectTypeOf, it } from "vitest";
import type { ViewType } from "#lib/data/types.js";
import { diagramFor } from "./diagramFor.js";

describe("diagramFor", () => {
	it("shows the top, front and right of an F2L pair and hides unrelated colors", () => {
		expectTypeOf(diagramFor).parameter(1).toEqualTypeOf<ViewType>();
		const { top, sides } = diagramFor("R U F2", "F2L");
		expect(top.join("")).toBe("-------WW");
		expect(sides?.front.join("")).toBe("WRRWRRGGG");
		expect(sides?.right.join("")).toBe("----GGWGG");
	});

	it("places the four adjacent strips around the top face in reading order", () => {
		const diagram = diagramFor("R U F2", "PLL");
		expect(diagram.sides).toBeUndefined();
		expect(diagram.top.join("")).toBe(["RRR", "GYYYB", "GYYYB", "OBWWR", "WGG"].join(""));
	});

	it("masks all but the yellow stickers in the same projection for OLL", () => {
		const pll = diagramFor("R U F2", "PLL");
		const oll = diagramFor("R U F2", "OLL");
		expect(oll.top.join("")).toBe(pll.top.join("").replace(/[^Y]/g, "-"));
	});
});
