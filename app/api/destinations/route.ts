import { json } from "@/lib/api";
import { destinations } from "@/lib/data";

export async function GET() {
  return json({ destinations });
}
