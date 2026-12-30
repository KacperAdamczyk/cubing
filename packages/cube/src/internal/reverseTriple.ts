import type { Triple } from "../types.js";

export function reverseTriple<T>([a, b, c]: Triple<T>): Triple<T> {
	return [c, b, a];
}
