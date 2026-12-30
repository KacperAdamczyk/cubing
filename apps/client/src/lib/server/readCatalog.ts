import { db } from "db";

/** Read the complete public catalog with one relational query, in catalog order. */
export const readCatalog = () =>
	db.query.cube
		.findMany({
			with: { sets: { with: { subsets: { with: { cases: { with: { algorithms: true } } } } } } },
		})
		.sync();

export type StoredSet = ReturnType<typeof readCatalog>[number]["sets"][number];
export type StoredCase = StoredSet["subsets"][number]["cases"][number];
