import Menu from "@lucide/solid/icons/menu";
import PanelLeft from "@lucide/solid/icons/panel-left";
import {
	createRootRoute,
	HeadContent,
	Link,
	Outlet,
	Scripts,
	useRouter,
} from "@tanstack/solid-router";
import { createSignal, Loading, onSettled, type ParentProps } from "solid-js";
import favicon from "#lib/assets/favicon.svg";
import Breadcrumbs from "#lib/components/Breadcrumbs.js";
import ThemeToggle from "#lib/components/ThemeToggle.js";
import AppSidebar from "#lib/layout/AppSidebar.js";
import stylesheet from "../layout.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "My Cubing Algs" },
		],
		links: [
			{ rel: "icon", type: "image/svg+xml", href: favicon },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{ rel: "stylesheet", href: stylesheet },
		],
	}),
	shellComponent: Document,
	component: AppLayout,
	notFoundComponent: () => (
		<div class="card card-dash items-center gap-4 border-base-300 p-10 text-center">
			<h1 class="page-title">Page not found</h1>
			<Link to="/" class="btn btn-primary">
				Browse algorithms
			</Link>
		</div>
	),
});

function Document(props: ParentProps) {
	return (
		<html lang="en" data-theme="dark">
			<head>
				<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0e0f16" />
				<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f5f6fb" />
				<script>
					{
						'try { if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light" } catch {}'
					}
				</script>
				<HeadContent />
			</head>
			<body>
				<Loading>{props.children}</Loading>
				<Scripts />
			</body>
		</html>
	);
}

const mobileDialog = {
	role: "dialog",
	"aria-modal": "true",
	"aria-label": "Navigation",
	tabindex: -1,
} as const;

function AppLayout() {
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
						<Menu class="size-5" aria-hidden="true" />
					</button>
					<label
						class="btn btn-square btn-ghost hidden max-lg:[@media(scripting:none)]:inline-flex"
						for="app-drawer"
					>
						<Menu class="size-5" aria-hidden="true" />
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
						<PanelLeft class="size-[1.15rem]" aria-hidden="true" />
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
