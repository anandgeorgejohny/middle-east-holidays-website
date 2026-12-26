import { json, badRequest, unauthorized, isAdmin, cleanString } from "@/lib/api";
import { updateEnquiryStatus, type EnquiryStatus } from "@/lib/store";

export const dynamic = "force-dynamic";

const STATUSES: EnquiryStatus[] = ["new", "contacted", "closed"];

/** Admin only: update an enquiry's status. */
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(req)) return unauthorized();
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const status = cleanString(body?.status, 20) as EnquiryStatus;
  if (!STATUSES.includes(status))
    return badRequest(`Status must be one of: ${STATUSES.join(", ")}`);
  const enquiry = await updateEnquiryStatus(id, status);
  if (!enquiry) return json({ error: "Enquiry not found" }, 404);
  return json({ ok: true, enquiry });
}
