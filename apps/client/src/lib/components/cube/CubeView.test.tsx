import { expect, it } from "vitest";
import { diagramFor } from "#lib/cube/diagramFor.js";
import { render } from "#lib/test/render.js";
import CubeView from "./CubeView";

it("renders the three visible F2L faces in top, front and right order", () => {
	const view = render(() => <CubeView diagram={diagramFor("", "F2L")} />);
	const stickers = view.elements(".sticker");
	expect(stickers).toHaveLength(27);
	expect(stickers.slice(0, 9).every((item) => item.class.includes("bg-cube-blank"))).toBe(true);
	expect(stickers.slice(9, 18).every((item) => item.class.includes("bg-cube-red"))).toBe(true);
	expect(stickers.slice(18).every((item) => item.class.includes("bg-cube-green"))).toBe(true);
});

it("shows the top and four adjacent strips for last-layer diagrams", () => {
	const oll = render(() => <CubeView diagram={diagramFor("", "OLL")} />);
	const pll = render(() => <CubeView diagram={diagramFor("", "PLL")} />);
	expect(oll.elements(".bg-cube-yellow")).toHaveLength(9);
	expect(oll.elements(".bg-cube-blank")).toHaveLength(12);
	expect(pll.elements(".sticker")).toHaveLength(21);
	expect(pll.elements(".bg-cube-blank")).toHaveLength(0);
});
