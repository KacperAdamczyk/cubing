export interface SelectionProps {
	selected: ReadonlySet<string>;
	onToggle: (ids: string[], checked: boolean) => void;
}
