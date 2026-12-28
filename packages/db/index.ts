import { Database } from "bun:sqlite";
import { fileURLToPath } from "node:url";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { relations } from "./relations";

// Resolve packages/db/db.sqlite relative to dist/index.js.
const databasePath = fileURLToPath(new URL("../db.sqlite", import.meta.url));
const client = new Database(databasePath, { readonly: true });

export const db = drizzle({ client, relations });

export * from "./schema";
