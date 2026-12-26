import { NextResponse } from "next/server";
import crypto from "crypto";

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status });

export const badRequest = (message: string) => json({ error: message }, 400);
export const unauthorized = () => json({ error: "Unauthorized" }, 401);

/** Admin check: Authorization: Bearer <ADMIN_TOKEN> (timing-safe compare). */
export function isAdmin(req: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token || token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (v: unknown): v is string =>
  typeof v === "string" && EMAIL_RE.test(v.trim()) && v.length <= 254;

export const cleanString = (v: unknown, max = 500): string =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/* Basic in-memory rate limit (per IP, sliding window). Good enough as a
   first line of defence; put a real WAF/rate-limiter in front for scale. */
const hits = new Map<string, number[]>();

export function rateLimited(req: Request, limit = 10, windowMs = 60_000): boolean {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > limit;
}
