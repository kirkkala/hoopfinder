import { afterEach, beforeEach, expect, test, vi } from "vitest";

const queries: string[] = [];

const postgres = vi.hoisted(() =>
  vi.fn(() => {
    const sql = (strings: TemplateStringsArray) => {
      const text = strings.join(" ").replace(/\s+/g, " ").trim();
      queries.push(text);
      if (text.includes("to_regclass")) return Promise.resolve([{ ready: "feedback_limits" }]);
      return Promise.resolve([]);
    };
    return sql;
  }),
);

vi.mock("postgres", () => ({ default: postgres }));

import { databaseResponds, isDatabaseUnavailable, withDb } from "./db";

const globalForDb = globalThis as typeof globalThis & {
  __hoopfinderSql?: unknown;
  __hoopfinderSchema?: unknown;
  __hoopfinderSchemaVersion?: unknown;
  __hoopfinderDbDownAt?: unknown;
};

const originalDatabaseUrl = process.env.DATABASE_URL;

beforeEach(() => {
  queries.length = 0;
  postgres.mockClear();
  delete globalForDb.__hoopfinderSql;
  delete globalForDb.__hoopfinderSchema;
  delete globalForDb.__hoopfinderSchemaVersion;
  delete globalForDb.__hoopfinderDbDownAt;
  process.env.DATABASE_URL = "postgres://localhost/hoopfinder";
});

afterEach(() => {
  vi.useRealTimers();
  delete globalForDb.__hoopfinderSql;
  delete globalForDb.__hoopfinderSchema;
  delete globalForDb.__hoopfinderSchemaVersion;
  delete globalForDb.__hoopfinderDbDownAt;
  if (originalDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = originalDatabaseUrl;
});

test("leaves an existing database unchanged", async () => {
  await expect(withDb(async () => "ok")).resolves.toBe("ok");

  expect(queries).toEqual(["SELECT to_regclass('public.feedback_limits') AS ready"]);
});

test("a page that makes no query does not report the database as down", () => {
  expect(isDatabaseUnavailable()).toBe(false);
  expect(postgres).not.toHaveBeenCalled();
});

test("asking the database finds an outage that no earlier query has met", async () => {
  await expect(databaseResponds()).resolves.toBe(true);
  expect(queries).toContain("SELECT 1");
  expect(isDatabaseUnavailable()).toBe(false);

  vi.spyOn(console, "error").mockImplementation(() => {});
  globalForDb.__hoopfinderSql = () => Promise.reject(new Error("connection refused"));
  await expect(databaseResponds()).resolves.toBe(false);
  expect(isDatabaseUnavailable()).toBe(true);
  vi.restoreAllMocks();

  delete process.env.DATABASE_URL;
  await expect(databaseResponds()).resolves.toBe(false);
});

test("a missing connection string counts as down without a query", () => {
  delete process.env.DATABASE_URL;
  expect(isDatabaseUnavailable()).toBe(true);
});

test("a failed query is believed for a minute, and a working one clears it at once", async () => {
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => {});
  const failing = async () => {
    throw new Error("connection refused");
  };

  await expect(withDb(failing)).resolves.toBeNull();
  expect(isDatabaseUnavailable()).toBe(true);
  vi.advanceTimersByTime(59_000);
  expect(isDatabaseUnavailable()).toBe(true);
  vi.advanceTimersByTime(2_000);
  expect(isDatabaseUnavailable()).toBe(false);

  await expect(withDb(failing)).resolves.toBeNull();
  expect(isDatabaseUnavailable()).toBe(true);
  await expect(withDb(async () => "ok")).resolves.toBe("ok");
  expect(isDatabaseUnavailable()).toBe(false);
  vi.restoreAllMocks();
});
