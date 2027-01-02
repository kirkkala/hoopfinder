import { expect, test, vi } from "vitest";

const databaseResponds = vi.hoisted(() => vi.fn());

vi.mock("@/lib/db", () => ({ databaseResponds }));

import { GET } from "./route";

test("reports whether the database answers, and is never cached", async () => {
  databaseResponds.mockResolvedValueOnce(true);
  const up = await GET();
  expect(await up.json()).toEqual({ ok: true });
  expect(up.headers.get("Cache-Control")).toBe("no-store");

  databaseResponds.mockResolvedValueOnce(false);
  expect(await (await GET()).json()).toEqual({ ok: false });
});
