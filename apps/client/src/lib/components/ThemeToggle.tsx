import { createSignal, onSettled } from "solid-js";
import Icon from "#lib/components/Icon.js";

export default function ThemeToggle() {
	const [isLight, setLight] = createSignal(false);

	// The early script in the document head applies the saved theme before first paint.
	onSettled(() => {
		setLight(document.documentElement.dataset.theme === "light");
	});

	function changeTheme(light: boolean) {
		setLight(light);
		const theme = light ? "light" : "dark";
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem("theme", theme);
		} catch {
			// The current page still works when storage is disabled.
		}
	}

	return (
		<label class="swap rounded-full border border-base-300 bg-base-100 p-1 text-muted has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary">
			<input
				type="checkbox"
				aria-label="Toggle theme"
				checked={isLight()}
				onChange={(event) => changeTheme(event.currentTarget.checked)}
			/>
			<span class="flex items-center gap-1" aria-hidden="true">
				<Icon
					name="sun"
					class="size-7 rounded-full p-1.5 transition-colors in-[[data-theme=light]]:bg-primary/15 in-[[data-theme=light]]:text-primary"
				/>
				<Icon
					name="moon"
					class="size-7 rounded-full p-1.5 transition-colors in-[[data-theme=dark]]:bg-primary/20 in-[[data-theme=dark]]:text-primary"
				/>
			</span>
		</label>
	);
}
