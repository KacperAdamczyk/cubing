import { Color } from "cube";
import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import Stickers from "./Stickers";

it("maps every color and the mask in input order, including repeated stickers", () => {
	const view = render(() => (
		<Stickers items={[Color.W, Color.Y, Color.B, Color.G, Color.R, Color.O, "-", Color.W]} />
	));
	expect(view.elements(".sticker").map((sticker) => sticker.class)).toEqual([
		"sticker bg-cube-white",
		"sticker bg-cube-yellow",
		"sticker bg-cube-blue",
		"sticker bg-cube-green",
		"sticker bg-cube-red",
		"sticker bg-cube-orange",
		"sticker bg-cube-blank",
		"sticker bg-cube-white",
	]);
});

it("adds no stickers for an empty face", () => {
	expect(render(() => <Stickers items={[]} />).elements(".sticker")).toHaveLength(0);
});
