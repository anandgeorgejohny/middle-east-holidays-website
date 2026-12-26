import { json } from "@/lib/api";
import { packages } from "@/lib/data";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const destination = searchParams.get("destination");
  const maxPrice = Number(searchParams.get("maxPrice") ?? NaN);
  let result = packages;
  if (destination) result = result.filter((p) => p.destinationSlug === destination);
  if (!Number.isNaN(maxPrice)) result = result.filter((p) => p.priceAed <= maxPrice);
  return json({ packages: result });
}
