import type { ViewType } from "#lib/data/types.js";
import cube from "./cube.webp";
import f2l from "./f2l.webp";
import oll from "./oll.webp";
import pll from "./pll.webp";

// Illustrations for navigation only. Case diagrams are generated from the setup moves.
export const cubes: Record<ViewType | "all", string> = { all: cube, F2L: f2l, OLL: oll, PLL: pll };
