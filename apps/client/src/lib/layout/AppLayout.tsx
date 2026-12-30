import { Outlet, useRouter } from "@tanstack/solid-router";
import { createSignal, onSettled } from "solid-js";
import Breadcrumbs from "#lib/components/Breadcrumbs.js";
import Icon from "#lib/components/Icon.js";
import ThemeToggle from "#lib/components/ThemeToggle.js";
import AppSidebar from "./AppSidebar";

const mobileDialog = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Navigation",
	tabindex: -1,
} as const;

export default function AppLayout() {
	const router = useRouter();
	const [expanded, setExpanded] = createSignal(true);
	const [mobileOpen, setMobileOpen] = createSignal(false);
	let menuButton!: HTMLButtonElement;
	let sidebar!: HTMLDivElement;

	function openSidebar() {
		setMobileOpen(true);
		requestAnimationFrame(() => sidebar.focus({ preventScroll: true }));
	}

	function closeSidebar() {
		setMobileOpen(false);
		requestAnimationFrame(() => menuButton.focus({ preventScroll: true }));
	}

	onSettled(() => {
		const desktop = window.matchMedia("(min-width: 64rem)");
		const reset = () => setMobileOpen(false);
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape" && mobileOpen() && !event.defaultPrevented) closeSidebar();
		};
		const unsubscribe = router.subscribe("onBeforeNavigate", reset);
		desktop.addEventListener("change", reset);
		window.addEventListener("keydown", onKey);
		return () => {
			unsubscribe();
			desktop.removeEventListener("change", reset);
			window.removeEventListener("keydown", onKey);
		};
	});

	return (
		<div class={["drawer", { "lg:drawer-open": expanded() }]}>
			<input
				id="app-drawer"
				type="checkbox"
				class="drawer-toggle hidden"
				checked={mobileOpen()}
				onChange={closeSidebar}
			/>
			<div class="drawer-content flex min-h-dvh flex-col bg-base-200" inert={mobileOpen()}>
				<header class="navbar sticky top-0 z-20 border-b border-base-300/80 bg-base-200/90 px-3 backdrop-blur-md sm:px-6 lg:px-8">
					<button
						ref={menuButton}
						type="button"
						class="btn btn-square btn-ghost lg:hidden [@media(scripting:none)]:hidden"
						aria-label="Open sidebar"
						aria-controls="sidebar"
						aria-expanded={mobileOpen() ? "true" : "false"}
						onClick={openSidebar}
					>
						<Icon name="menu" class="size-5" />
					</button>
					<label
						class="btn btn-square btn-ghost hidden max-lg:[@media(scripting:none)]:inline-flex"
						for="app-drawer"
					>
						<Icon name="menu" class="size-5" />
						<span class="sr-only">Open sidebar</span>
					</label>
					<button
						type="button"
						class="btn btn-square btn-ghost hidden text-muted hover:text-base-content lg:inline-flex lg:[@media(scripting:none)]:hidden"
						aria-label="Toggle sidebar"
						aria-controls="sidebar"
						aria-expanded={expanded() ? "true" : "false"}
						onClick={() => setExpanded(!expanded())}
					>
						<Icon name="panel-left" class="size-[1.15rem]" />
					</button>
					<div class="mx-3 hidden h-5 w-px bg-base-300 sm:block" />
					<div class="min-w-0 flex-1">
						<Breadcrumbs />
					</div>
					<ThemeToggle />
				</header>
				<main class="flex-1 px-4 py-5 sm:px-6 sm:py-[clamp(1.25rem,8vh-2.5rem,2rem)] lg:px-8 xl:px-12">
					<div class="mx-auto w-full max-w-[68rem]">
						<Outlet />
					</div>
				</main>
			</div>
			<div
				ref={sidebar}
				class={[
					"drawer-side z-30",
					{ "motion-safe:transition-opacity motion-safe:delay-0": mobileOpen() },
				]}
				id="sidebar"
				{...(mobileOpen() ? mobileDialog : {})}
			>
				<label for="app-drawer" class="drawer-overlay" aria-hidden="true">
					<span class="sr-only">Close sidebar</span>
				</label>
				<AppSidebar onClose={closeSidebar} />
			</div>
		</div>
	);
}
