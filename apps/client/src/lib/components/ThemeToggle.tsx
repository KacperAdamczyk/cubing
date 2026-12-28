import Moon from "@lucide/solid/icons/moon";
import Sun from "@lucide/solid/icons/sun";
import { createSignal, onSettled } from "solid-js";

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
		<label class="btn btn-circle btn-ghost swap swap-rotate has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
			<input
				type="checkbox"
				aria-label="Toggle theme"
				checked={isLight()}
				onChange={(event) => changeTheme(event.currentTarget.checked)}
			/>
			<Sun class="swap-off size-5" />
			<Moon class="swap-on size-5" />
		</label>
	);
}
