export const normalizeSearch = (text: string) =>
	text
		.toLowerCase()
		.replaceAll("×", "x")
		.replace(/[\s-]+/g, " ")
		.trim();
