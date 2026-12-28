import { db } from "db";

/** Read the complete public catalog with one relational query, in catalog order. */
export const getCatalog = () =>
	db.query.cube
		.findMany({
			with: { sets: { with: { subsets: { with: { cases: { with: { algorithms: true } } } } } } },
		})
		.sync();

// Vite runs in Node for the Cloudflare plugin. Only this build step needs Bun.
if (import.meta.main) {
	console.log(JSON.stringify(getCatalog()));
}
