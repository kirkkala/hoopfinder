/** @vitest-environment node */

import { beforeEach, expect, test, vi } from "vitest";

const photos = vi.hoisted(() => ({
  readPublishedCourtPhoto: vi.fn(),
  deleteCourtPhoto: vi.fn(),
}));

vi.mock("@/lib/court-photos", () => photos);
vi.mock("@/auth", () => ({ requireAdmin: vi.fn() }));

import { GET } from "./route";

const params = { params: Promise.resolve({ id: "photo-1" }) };

beforeEach(() => {
  vi.clearAllMocks();
});

test("lets the browser and the CDN keep a photo for a day", async () => {
  photos.readPublishedCourtPhoto.mockResolvedValue({
    bytes: new Uint8Array([1, 2, 3]),
    contentType: "image/webp",
  });

  const response = await GET(
    new Request("https://www.hoopfinder.fi/api/court-photos/photo-1?thumb=1"),
    params,
  );

  expect(response.headers.get("Cache-Control")).toBe("public, max-age=86400, s-maxage=86400");
  expect(response.headers.get("Content-Type")).toBe("image/webp");
  expect(photos.readPublishedCourtPhoto).toHaveBeenCalledWith("photo-1", "thumb");
});

test("a missing photo is not cached", async () => {
  photos.readPublishedCourtPhoto.mockResolvedValue(null);

  const response = await GET(
    new Request("https://www.hoopfinder.fi/api/court-photos/photo-1"),
    params,
  );

  expect(response.status).toBe(404);
  expect(response.headers.get("Cache-Control")).toBeNull();
});
