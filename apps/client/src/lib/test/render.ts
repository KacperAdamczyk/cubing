import { type JSX, renderToString } from "@solidjs/web";

/** Query the HTML Solid sends before hydration, without starting a browser. */
export function render(view: () => JSX.Element) {
	const html = renderToString(view, { noScripts: true });

	return {
		text(selector: string) {
			let value = "";
			new HTMLRewriter()
				.on(selector, {
					element() {
						// Separate matches, keeping the whitespace inside each one intact.
						value += " ";
					},
					text(chunk) {
						value += chunk.text;
					},
				})
				.transform(html);
			return value.trim();
		},
		elements(selector: string) {
			const matches: Record<string, string>[] = [];
			new HTMLRewriter()
				.on(selector, {
					element(node) {
						matches.push(Object.fromEntries(node.attributes));
					},
				})
				.transform(html);
			return matches;
		},
	};
}
