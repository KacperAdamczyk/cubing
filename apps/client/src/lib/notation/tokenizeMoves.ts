/** Preserve whitespace and delimiters so the displayed moves can be copied verbatim. */
export const tokenizeMoves = (text: string) => text.match(/[()[\]]+|[^\s()[\]]+|\s+/g) ?? [];
