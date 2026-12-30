import { type Color, type ColorOrientation, schemes } from "../colorSchemes.js";
import type { Face } from "../types.js";

export function expandColors({ U, F }: ColorOrientation): Record<Face, Color> {
	const scheme = schemes[U];
	const sides: readonly Color[] = scheme?.sides ?? [];
	const front = sides.indexOf(F);
	if (front < 0) throw new RangeError(`Invalid cube orientation U=${U}, F=${F}`);

	return {
		U,
		D: scheme.down,
		F,
		R: sides[(front + 1) % 4]!,
		B: sides[(front + 2) % 4]!,
		L: sides[(front + 3) % 4]!,
	};
}
