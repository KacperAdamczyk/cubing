// Keep bracketed adjustments and parenthesized triggers together on one line.
export function groupNotation(notation: string) {
	return notation
		.trim()
		.replace(/\s+/g, " ")
		.replace(/([([]) | ([)\]])/g, "$1$2")
		.split(/(\([^)]*\)|\[[^\]]*\])/);
}
