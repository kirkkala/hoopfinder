import { databaseResponds } from "@/lib/db";

/**
 * Asked by the add court map when a visitor places a pin, before the form opens.
 * Crawlers never place a pin, so this does not wake a sleeping database for them.
 */
export async function GET() {
  return Response.json(
    { ok: await databaseResponds() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
