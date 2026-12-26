import {
  json, badRequest, unauthorized, isAdmin, isEmail, cleanString, rateLimited,
} from "@/lib/api";
import { createEnquiry, listEnquiries } from "@/lib/store";
import { SITE, whatsappLink, packages } from "@/lib/data";

export const dynamic = "force-dynamic";

/** Admin only: list enquiries. */
export async function GET(req: Request) {
  if (!isAdmin(req)) return unauthorized();
  const enquiries = await listEnquiries();
  return json({ enquiries, count: enquiries.length });
}

/** Public: submit an enquiry. Always returns WhatsApp + mailto handoffs. */
export async function POST(req: Request) {
  if (rateLimited(req, 8)) return json({ error: "Too many requests, please try again shortly." }, 429);
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return badRequest("Invalid JSON body");

  // Honeypot: bots fill the hidden "website" field; humans never see it.
  if (cleanString(body.website)) return json({ ok: true }, 201);

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 254).toLowerCase();
  const phone = cleanString(body.phone, 40);
  const destination = cleanString(body.destination, 80);
  const packageSlug = cleanString(body.packageSlug, 80);
  const travelDate = cleanString(body.travelDate, 40);
  const budget = cleanString(body.budget, 80);
  const message = cleanString(body.message, 2000);
  const travellersRaw = Number(body.travellers ?? 2);
  const travellers = Number.isFinite(travellersRaw)
    ? Math.min(50, Math.max(1, Math.round(travellersRaw)))
    : 2;

  if (name.length < 2) return badRequest("Please enter your name.");
  if (!isEmail(email)) return badRequest("Please enter a valid email address.");
  if (phone && !/^[+\d][\d\s\-()]{6,}$/.test(phone))
    return badRequest("Please enter a valid phone number.");

  const enquiry = await createEnquiry({
    name, email, phone, destination, packageSlug, travelDate, travellers, budget, message,
  });

  const pkg = packages.find((p) => p.slug === packageSlug);
  const lines = [
    `Hello Middle East Holidays, I'm ${name}.`,
    pkg ? `I'm interested in the ${pkg.title} package (from ${pkg.priceAed} AED).`
        : destination ? `I'm interested in a trip to ${destination}.`
        : "I'd like to plan a trip.",
    travelDate ? `Travel date: ${travelDate}` : "",
    `Travellers: ${travellers}`,
    budget ? `Budget: ${budget}` : "",
    message ? `Message: ${message}` : "",
    `Email: ${email}${phone ? ` · Phone: ${phone}` : ""}`,
  ].filter(Boolean);

  return json(
    {
      ok: true,
      enquiry,
      handoff: {
        whatsapp: whatsappLink(lines.join("\n")),
        mailto: `mailto:${SITE.hq.email}?subject=${encodeURIComponent(
          `Travel enquiry — ${pkg?.title ?? destination ?? "Middle East Holidays"}`
        )}&body=${encodeURIComponent(lines.join("\n"))}`,
      },
    },
    201
  );
}
