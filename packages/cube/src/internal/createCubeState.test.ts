import { expect, test } from "vitest";
import { Face } from "../types.js";
import { createCubeState } from "./createCubeState.js";

test("each solved piece occupies its own slot in layer order", () => {
	const state = createCubeState();
	const slots = state.map(({ stickers }) =>
		Object.values(stickers).filter(Boolean).sort().join(""),
	);
	expect(slots.slice(0, 9).join(" ")).toBe("BLU BU BRU LU U RU FLU FU FRU");
	expect(slots.slice(9, 17).join(" ")).toBe("BL B BR L R FL F FR");
	expect(slots.slice(17).join(" ")).toBe("BDL BD BDR DL D DR DFL DF DFR");
});

test("each face starts with nine stickers pointing in its own direction", () => {
	const state = createCubeState();
	for (const face of Object.values(Face)) {
		expect(state.filter(({ stickers }) => stickers[face] === face)).toHaveLength(9);
	}
});
