import { json } from "@/lib/api";
import { storageMode } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return json({
    ok: true,
    service: "middle-east-holidays-website",
    storage: storageMode(),
    adminConfigured: Boolean(process.env.ADMIN_TOKEN),
    time: new Date().toISOString(),
  });
}
