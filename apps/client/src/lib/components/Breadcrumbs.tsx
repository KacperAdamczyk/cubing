import ChevronLeft from "@lucide/solid/icons/chevron-left";
import { Link, useLocation, useParams } from "@tanstack/solid-router";
import { createMemo, For, Show } from "solid-js";
import favicon from "#lib/assets/favicon.svg";
import { getBreadcrumbs } from "#lib/data/breadcrumbs.js";
import { catalog } from "#lib/data/catalog.js";

export default function Breadcrumbs() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const params = useParams({ strict: false });
	const crumbs = createMemo(() => getBreadcrumbs(catalog, params(), pathname()));

	return (
		<>
			<Show
				when={crumbs().at(-2)}
				fallback={
					<Link
						to="/"
						class="absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap sm:hidden"
					>
						<img src={favicon} alt="" class="size-6" />
						<span class="font-semibold tracking-tight">My Cubing Algs</span>
					</Link>
				}
			>
				{(parent) => (
					<Link
						{...parent().link}
						activeOptions={{ exact: true }}
						class="flex items-center gap-1 px-1 text-sm font-medium text-muted hover:text-base-content sm:hidden"
					>
						<ChevronLeft class="size-4" />
						<span class="truncate">{parent().name}</span>
					</Link>
				)}
			</Show>
			<nav aria-label="Breadcrumbs" class="breadcrumbs hidden px-1 text-[0.94rem] sm:block">
				<ul>
					<For each={crumbs().slice(0, -1)}>
						{(crumb) => (
							<li>
								<Link
									{...crumb.link}
									activeOptions={{ exact: true }}
									class="text-muted hover:text-base-content"
								>
									{crumb.name}
								</Link>
							</li>
						)}
					</For>
					<li class="font-medium" aria-current="page">
						{crumbs().at(-1)?.name}
					</li>
				</ul>
			</nav>
		</>
	);
}
