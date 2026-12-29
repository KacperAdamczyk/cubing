import ArrowRight from "@lucide/solid/icons/arrow-right";
import Dumbbell from "@lucide/solid/icons/dumbbell";
import Play from "@lucide/solid/icons/play";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { For } from "solid-js";
import CubeCard from "#lib/components/CubeCard.js";
import { catalog } from "#lib/data/catalog.js";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div class="flex flex-col gap-5 sm:gap-[clamp(1.25rem,8vh-2.5rem,2rem)]">
			<For each={catalog}>{(cube) => <CubeCard cube={cube} />}</For>
			<Link
				to="/train"
				class="panel interactive group flex-row items-center gap-4 p-4 sm:px-6 sm:py-5"
			>
				<div class="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary sm:size-13">
					<Dumbbell class="size-6 sm:size-7" aria-hidden="true" />
				</div>
				<div class="min-w-0 flex-1">
					<h2 class="text-lg leading-tight font-semibold tracking-tight sm:text-[1.4rem]">
						<span class="sm:hidden">Start training</span>
						<span class="hidden sm:inline">Practice mode</span>
					</h2>
					<p class="mt-1 text-sm text-muted sm:text-[0.96rem]">Choose cases to drill.</p>
				</div>
				<ArrowRight class="size-5 shrink-0 text-primary sm:hidden" aria-hidden="true" />
				<span class="btn hidden h-11 border-primary/25 bg-primary/10 px-5 text-primary group-hover:bg-primary/20 sm:inline-flex">
					<Play class="size-4" aria-hidden="true" />
					Start training
				</span>
			</Link>
		</div>
	);
}
