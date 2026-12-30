import icons from "#lib/assets/icons.svg?no-inline";

type IconName =
	| "arrow-left"
	| "arrow-right"
	| "arrow-up-right"
	| "box"
	| "check"
	| "chevron-down"
	| "chevron-left"
	| "circle-exclamation-point"
	| "code"
	| "dumbbell"
	| "eye"
	| "grid-2x2"
	| "layers"
	| "library-big"
	| "lightbulb"
	| "list-checks"
	| "menu"
	| "moon"
	| "panel-left"
	| "play"
	| "search"
	| "shield-check"
	| "shuffle"
	| "sun"
	| "x";

export default function Icon(props: { name: IconName; class?: string }) {
	return (
		<svg
			class={props.class}
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<use href={`${icons}#${props.name}`} />
		</svg>
	);
}
