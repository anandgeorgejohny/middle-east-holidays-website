/**
 * Create the database tables. Usage:
 *   DATABASE_URL=postgres://... npm run db:setup
 * (The app also auto-creates tables on first use — this is for explicit setup.)
 */
import { readFile } from "fs/promises";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.");
  process.exit(1);
}

const sql = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
const client = new pg.Client({
  connectionString: url,
  ssl: url.includes("localhost") ? undefined : { rejectUnauthorized: false },
});
await client.connect();
await client.query(sql);
await client.end();
console.log("Database schema is ready (enquiries, newsletter_subscribers).");
