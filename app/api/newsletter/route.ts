import { json, badRequest, isEmail, cleanString, rateLimited } from "@/lib/api";
import { addSubscriber } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (rateLimited(req, 10)) return json({ error: "Too many requests" }, 429);
  const body = await req.json().catch(() => null);
  if (!body) return badRequest("Invalid JSON body");
  if (cleanString(body.website)) return json({ ok: true }); // honeypot
  const email = cleanString(body.email, 254).toLowerCase();
  if (!isEmail(email)) return badRequest("A valid email is required");
  await addSubscriber(email);
  return json({ ok: true, message: "Subscribed. Welcome aboard!" }, 201);
}
