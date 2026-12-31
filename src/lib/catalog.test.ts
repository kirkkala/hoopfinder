import { expect, test } from "vitest";
import { getCourtCatalog } from "@/lib/catalog";
import { KOLKKI_ENABLED } from "@/lib/sources";

test("the catalog has Kolkki hoops only when Kolkki is switched on", async () => {
  const { courts, fetchedAtBySource, sourceById } = await getCourtCatalog();
  const listed = [...courts, ...courts.flatMap((court) => court.hidden ?? [])];

  expect(courts.length).toBeGreaterThan(0);
  expect(listed.some((court) => court.source === "kolkki")).toBe(KOLKKI_ENABLED);
  expect([...sourceById.keys()].some((id) => id.startsWith("kolkki-"))).toBe(KOLKKI_ENABLED);
  expect("kolkki" in fetchedAtBySource).toBe(KOLKKI_ENABLED);
});
