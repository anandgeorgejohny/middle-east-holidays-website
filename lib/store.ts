/**
 * Enquiry / newsletter persistence.
 *
 * - If DATABASE_URL is set → Postgres (tables auto-created on first use).
 * - Else in local dev → JSON file at data/store.json (gitignored).
 * - Else (serverless without DB) → in-memory; enquiries still return a
 *   WhatsApp + mailto handoff so no lead is ever lost. Set DATABASE_URL
 *   in production for durable storage.
 */
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type EnquiryStatus = "new" | "contacted" | "closed";

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  packageSlug: string;
  travelDate: string;
  travellers: number;
  budget: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

const useDb = () => Boolean(process.env.DATABASE_URL);

/* ---------------- Postgres ---------------- */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pool: any = null;
let schemaReady: Promise<void> | null = null;

async function getPool() {
  if (!pool) {
    const { Pool } = await import("pg");
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL?.includes("localhost")
        ? undefined
        : { rejectUnauthorized: false },
      max: 5,
    });
  }
  if (!schemaReady) {
    schemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          destination TEXT NOT NULL DEFAULT '',
          package_slug TEXT NOT NULL DEFAULT '',
          travel_date TEXT NOT NULL DEFAULT '',
          travellers INTEGER NOT NULL DEFAULT 2,
          budget TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);
    })();
  }
  await schemaReady;
  return pool;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rowToEnquiry = (r: any): Enquiry => ({
  id: r.id,
  name: r.name,
  email: r.email,
  phone: r.phone,
  destination: r.destination,
  packageSlug: r.package_slug,
  travelDate: r.travel_date,
  travellers: r.travellers,
  budget: r.budget,
  message: r.message,
  status: r.status,
  createdAt: new Date(r.created_at).toISOString(),
});

/* ---------------- File / memory fallback ---------------- */

interface FileStore {
  enquiries: Enquiry[];
  subscribers: Subscriber[];
}

const memoryStore: FileStore = { enquiries: [], subscribers: [] };
const storePath = path.join(process.cwd(), "data", "store.json");

async function readFileStore(): Promise<FileStore> {
  try {
    const raw = await fs.readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as FileStore;
    memoryStore.enquiries = parsed.enquiries ?? [];
    memoryStore.subscribers = parsed.subscribers ?? [];
  } catch {
    /* first run or read-only FS — memory store is the fallback */
  }
  return memoryStore;
}

async function writeFileStore() {
  try {
    await fs.mkdir(path.dirname(storePath), { recursive: true });
    await fs.writeFile(storePath, JSON.stringify(memoryStore, null, 2));
  } catch {
    /* serverless read-only filesystem: keep in-memory only */
  }
}

/* ---------------- Public API ---------------- */

export const storageMode = () => (useDb() ? "postgres" : "file/memory");

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: crypto.randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  if (useDb()) {
    const db = await getPool();
    await db.query(
      `INSERT INTO enquiries (id,name,email,phone,destination,package_slug,travel_date,travellers,budget,message,status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        enquiry.id, enquiry.name, enquiry.email, enquiry.phone,
        enquiry.destination, enquiry.packageSlug, enquiry.travelDate,
        enquiry.travellers, enquiry.budget, enquiry.message, enquiry.status,
      ]
    );
  } else {
    const store = await readFileStore();
    store.enquiries.unshift(enquiry);
    await writeFileStore();
  }
  return enquiry;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  if (useDb()) {
    const db = await getPool();
    const { rows } = await db.query(
      "SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 500"
    );
    return rows.map(rowToEnquiry);
  }
  const store = await readFileStore();
  return [...store.enquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<Enquiry | null> {
  if (useDb()) {
    const db = await getPool();
    const { rows } = await db.query(
      "UPDATE enquiries SET status=$2 WHERE id=$1 RETURNING *",
      [id, status]
    );
    return rows[0] ? rowToEnquiry(rows[0]) : null;
  }
  const store = await readFileStore();
  const found = store.enquiries.find((e) => e.id === id);
  if (!found) return null;
  found.status = status;
  await writeFileStore();
  return found;
}

export async function addSubscriber(email: string): Promise<Subscriber> {
  const sub: Subscriber = {
    id: crypto.randomUUID(),
    email,
    createdAt: new Date().toISOString(),
  };
  if (useDb()) {
    const db = await getPool();
    await db.query(
      "INSERT INTO newsletter_subscribers (id,email) VALUES ($1,$2) ON CONFLICT (email) DO NOTHING",
      [sub.id, sub.email]
    );
  } else {
    const store = await readFileStore();
    if (!store.subscribers.some((s) => s.email === email)) {
      store.subscribers.unshift(sub);
      await writeFileStore();
    }
  }
  return sub;
}
