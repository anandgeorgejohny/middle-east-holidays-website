import { json } from "@/lib/api";
import { activities } from "@/lib/data";

export async function GET() {
  return json({ activities });
}
