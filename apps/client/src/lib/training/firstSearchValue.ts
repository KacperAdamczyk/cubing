// Repeated query parameters use the first value, as in URLSearchParams.get.
export const firstSearchValue = (value: unknown): unknown =>
	Array.isArray(value) ? value[0] : value;
