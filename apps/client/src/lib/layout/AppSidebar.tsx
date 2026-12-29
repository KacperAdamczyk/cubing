import ArrowUpRight from "@lucide/solid/icons/arrow-up-right";
import Dumbbell from "@lucide/solid/icons/dumbbell";
import Library from "@lucide/solid/icons/library-big";
import Search from "@lucide/solid/icons/search";
import X from "@lucide/solid/icons/x";
import { Link, useParams } from "@tanstack/solid-router";
import { createMemo, createSignal, For, onSettled } from "solid-js";
import favicon from "#lib/assets/favicon.svg";
import { searchCatalog, setSize } from "#lib/data/catalog.js";
import { cubeLabel } from "#lib/data/format.js";
import type { CubeSet, Subset } from "#lib/data/types.js";

const exact = { exact: true, includeSearch: false };
const navLink = "flex items-center gap-3 rounded-field px-3 py-2.5 text-[0.96rem] font-medium";
const navActive = { class: "bg-primary/12 text-primary" };
const navInactive = {
	class: "text-base-content/80 hover:bg-base-content/5 hover:text-base-content",
};

export default function AppSidebar(props: { onClose: () => void }) {
	const [query, setQuery] = createSignal("");
	const filtered = createMemo(() => searchCatalog(query()));
	let search!: HTMLInputElement;

	onSettled(() => {
		const focusSearch = (event: KeyboardEvent) => {
			if (
				event.key !== "/" ||
				event.metaKey ||
				event.ctrlKey ||
				event.altKey ||
				event.defaultPrevented
			)
				return;
			if (
				event.target instanceof HTMLElement &&
				(event.target.isContentEditable || event.target.matches("input,textarea,select"))
			)
				return;
			if (getComputedStyle(search).visibility !== "visible") return;
			event.preventDefault();
			search.focus();
		};
		window.addEventListener("keydown", focusSearch);
		return () => window.removeEventListener("keydown", focusSearch);
	});

	return (
		<aside class="flex h-dvh w-68 max-w-[88vw] flex-col border-r border-base-300 bg-sidebar xl:w-72">
			<div class="px-5">
				<div class="flex h-19 items-center justify-between">
					<Link to="/" activeOptions={exact} class="flex items-center gap-3 px-1">
						<img src={favicon} alt="" class="size-8" />
						<span class="text-xl font-semibold tracking-tight">My Cubing Algs</span>
					</Link>
					<button
						type="button"
						class="btn btn-ghost btn-sm btn-square text-muted lg:hidden [@media(scripting:none)]:hidden"
						aria-label="Close sidebar"
						onClick={props.onClose}
					>
						<X class="size-4" aria-hidden="true" />
					</button>
				</div>
				<label class="input w-full gap-2.5 border-base-300 bg-base-200 px-3 text-muted shadow-none focus-within:outline-primary">
					<Search class="size-4 shrink-0" aria-hidden="true" />
					<input
						ref={search}
						type="search"
						aria-label="Search cases"
						aria-keyshortcuts="/"
						placeholder="Search cases"
						class="text-base-content placeholder:text-muted placeholder:opacity-100"
						value={query()}
						onInput={(event) => setQuery(event.currentTarget.value)}
					/>
					<kbd class="kbd kbd-sm hidden size-5 rounded-md border-base-300 bg-sidebar font-mono text-xs shadow-none lg:inline-flex">
						/
					</kbd>
				</label>
				<nav aria-label="Main" class="mt-5 flex flex-col gap-1 border-b border-base-300 pb-5">
					<Link
						to="/"
						activeOptions={exact}
						activeProps={navActive}
						inactiveProps={navInactive}
						class={navLink}
					>
						<Library class="size-[1.15rem]" aria-hidden="true" />
						Library
					</Link>
					<Link to="/train" activeProps={navActive} inactiveProps={navInactive} class={navLink}>
						<Dumbbell class="size-[1.15rem]" aria-hidden="true" />
						Training
					</Link>
				</nav>
			</div>
			<nav
				aria-label="Algorithm sets"
				class="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-8 [scrollbar-width:thin]"
			>
				<For
					each={filtered()}
					fallback={
						<p class="px-2 py-6 text-center text-sm wrap-anywhere text-muted">
							No algs match “{query()}”.
						</p>
					}
				>
					{(cube) => (
						<>
							<Link
								to="/$cubeId"
								params={{ cubeId: cube.id }}
								activeOptions={exact}
								activeProps={{ class: "text-primary" }}
								class="eyebrow flex items-center justify-between px-3 py-2 hover:text-base-content"
							>
								{cubeLabel(cube.name)}
								<ArrowUpRight class="size-3.5" aria-hidden="true" />
							</Link>
							<ul class="menu w-full gap-3 px-0">
								<For each={cube.sets}>
									{(set) => <SetMenu set={set} searching={!!query().trim()} />}
								</For>
							</ul>
						</>
					)}
				</For>
			</nav>
		</aside>
	);
}

function SetMenu(props: { set: CubeSet; searching: boolean }) {
	return (
		<li
			data-type={props.set.viewType}
			class="[--menu-active-bg:var(--type-soft)] [--menu-active-fg:var(--type-accent)]"
		>
			<Link
				to="/$cubeId/$setId"
				params={{ cubeId: props.set.cubeId, setId: props.set.id }}
				activeOptions={exact}
				class="gap-3 py-2 text-base font-semibold"
			>
				<span class="size-2.5 rounded-[3px] bg-(--type-accent)" />
				{props.set.name}
				<span class="badge badge-sm min-w-6 border-0 bg-base-content/6 font-medium text-muted">
					{setSize(props.set)}
				</span>
			</Link>
			<ul>
				<For each={props.set.subsets}>
					{(subset) => (
						<SubsetMenu cubeId={props.set.cubeId} subset={subset} searching={props.searching} />
					)}
				</For>
			</ul>
		</li>
	);
}

function SubsetMenu(props: { cubeId: string; subset: Subset; searching: boolean }) {
	const route = useParams({ strict: false });
	const params = () => ({
		cubeId: props.cubeId,
		setId: props.subset.setId,
		subsetId: props.subset.id,
	});

	return (
		<li>
			<Link
				to="/$cubeId/$setId/$subsetId"
				params={params()}
				activeOptions={exact}
				class="mr-9 py-2 text-muted aria-[current=page]:text-(--type-accent)"
			>
				{props.subset.name}
			</Link>
			<details
				open={
					props.searching || props.subset.cases.length === 1 || route().subsetId === props.subset.id
				}
			>
				<summary class="absolute top-0 right-0 size-9 place-content-center text-muted hover:text-base-content">
					<span class="sr-only">{props.subset.name} cases</span>
				</summary>
				<ul>
					<For each={props.subset.cases}>
						{(item) => (
							<li>
								<Link
									to="/$cubeId/$setId/$subsetId/$caseId"
									params={{ ...params(), caseId: item.id }}
									activeOptions={exact}
									class="py-2 text-muted aria-[current=page]:text-(--type-accent)"
								>
									{item.name}
								</Link>
							</li>
						)}
					</For>
				</ul>
			</details>
		</li>
	);
}
