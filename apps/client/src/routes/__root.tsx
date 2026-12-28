import {
	createRootRoute,
	HeadContent,
	Link,
	Outlet,
	Scripts,
	useRouter,
} from "@tanstack/solid-router";
import Menu from "lucide-solid/icons/menu";
import { onCleanup, onMount, type ParentProps, Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";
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
			<h1 class="font-display text-3xl font-bold">Page not found</h1>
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
				<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#15151f" />
				<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f2f4f7" />
				<script>
					{
						'try { if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light" } catch {}'
					}
				</script>
				<HydrationScript />
			</head>
			<body>
				<HeadContent />
				<Suspense>{props.children}</Suspense>
				<Scripts />
			</body>
		</html>
	);
}

function AppLayout() {
	const router = useRouter();
	let drawer!: HTMLInputElement;
	onMount(() => {
		onCleanup(
			router.subscribe("onBeforeNavigate", () => {
				drawer.checked = false;
			}),
		);
	});

	return (
		<div class="drawer lg:drawer-open">
			<input
				ref={drawer}
				id="app-drawer"
				type="checkbox"
				class="drawer-toggle"
				aria-label="Sidebar"
			/>
			<div class="drawer-content app-bg flex min-h-screen flex-col">
				<header class="navbar sticky top-0 z-20 border-b border-base-300/80 bg-base-100/80 backdrop-blur-md">
					<label
						for="app-drawer"
						class="btn btn-square btn-ghost lg:hidden"
						aria-label="Open sidebar"
					>
						<Menu class="size-5" />
					</label>
					<div class="flex-1">
						<Breadcrumbs />
					</div>
					<ThemeToggle />
				</header>
				<main class="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
					<div class="mx-auto w-full max-w-5xl">
						<Outlet />
					</div>
				</main>
			</div>
			<div class="drawer-side z-30">
				<label for="app-drawer" class="drawer-overlay" aria-label="Close sidebar" />
				<AppSidebar />
			</div>
		</div>
	);
}
