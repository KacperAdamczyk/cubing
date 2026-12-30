import type { Color } from "cube";

export type Sticker = Color | "-";

/** Stickers in display order. Last-layer diagrams include the four surrounding strips. */
export interface Diagram {
	top: Sticker[];
	sides?: { front: Sticker[]; right: Sticker[] };
}
