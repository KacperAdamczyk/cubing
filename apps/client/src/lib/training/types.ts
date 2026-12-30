/** Both trainer routes use the same shareable search, e.g. ?cases=Ua,Ub,H&step=2. */
export interface TrainingSearch {
	cases?: string;
	step?: number;
}
