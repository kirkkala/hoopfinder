import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import {
  canLocateOnEntry,
  readOrigin,
  requestOrigin,
  useLocationStatus,
  writeOrigin,
} from "./origin";

const LOCATED_KEY = "hoopfinder-located";

type Fix = (onFix: PositionCallback, onError: PositionErrorCallback) => void;

function stubBrowser({
  permission,
  getCurrentPosition,
}: {
  /** "unknown" is a browser that cannot report the permission. */
  permission: PermissionState | "unknown";
  getCurrentPosition?: Fix;
}) {
  const locate = vi.fn<Fix>(getCurrentPosition ?? (() => {}));
  Object.defineProperty(navigator, "geolocation", {
    configurable: true,
    value: { getCurrentPosition: locate },
  });
  Object.defineProperty(navigator, "permissions", {
    configurable: true,
    value: {
      query: () =>
        permission === "unknown"
          ? Promise.reject(new TypeError("not supported"))
          : Promise.resolve({ state: permission }),
    },
  });
  return locate;
}

const fixAt =
  (latitude: number, longitude: number): Fix =>
  (onFix) =>
    onFix({ coords: { latitude, longitude } } as GeolocationPosition);

const failWith =
  (code: number): Fix =>
  (_onFix, onError) =>
    onError({ code } as GeolocationPositionError);

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

afterEach(() => {
  Reflect.deleteProperty(navigator, "geolocation");
  Reflect.deleteProperty(navigator, "permissions");
});

test("stores a location for the tab and ignores a broken or incomplete value", () => {
  expect(readOrigin()).toBeNull();

  writeOrigin({ lat: 60.17, lon: 24.94 });
  expect(readOrigin()).toEqual({ lat: 60.17, lon: 24.94 });

  sessionStorage.setItem("hoopfinder-origin", "{");
  expect(readOrigin()).toBeNull();

  sessionStorage.setItem("hoopfinder-origin", JSON.stringify({ lat: "north", lon: 24 }));
  expect(readOrigin()).toBeNull();
});

test("a first-time visitor is not located on entry", async () => {
  stubBrowser({ permission: "prompt" });
  expect(await canLocateOnEntry()).toBe(false);

  stubBrowser({ permission: "unknown" });
  expect(await canLocateOnEntry()).toBe(false);
});

test("a visitor who has allowed the location is located on entry", async () => {
  stubBrowser({ permission: "granted" });
  expect(await canLocateOnEntry()).toBe(true);

  // A browser that asks again each session, or cannot report the permission.
  localStorage.setItem(LOCATED_KEY, "1");
  stubBrowser({ permission: "prompt" });
  expect(await canLocateOnEntry()).toBe(true);
  stubBrowser({ permission: "unknown" });
  expect(await canLocateOnEntry()).toBe(true);
});

test("a blocked location is never requested on entry", async () => {
  localStorage.setItem(LOCATED_KEY, "1");
  stubBrowser({ permission: "denied" });
  expect(await canLocateOnEntry()).toBe(false);
});

test("a fix is remembered, a refusal is forgotten, and a timeout changes nothing", () => {
  const onStatus = vi.fn();

  stubBrowser({ permission: "prompt", getCurrentPosition: fixAt(60.17, 24.94) });
  requestOrigin(onStatus);
  expect(onStatus).toHaveBeenLastCalledWith("granted");
  expect(readOrigin()).toEqual({ lat: 60.17, lon: 24.94 });
  expect(localStorage.getItem(LOCATED_KEY)).toBe("1");

  stubBrowser({ permission: "prompt", getCurrentPosition: failWith(3) });
  requestOrigin(onStatus);
  expect(onStatus).toHaveBeenLastCalledWith("unavailable");
  expect(localStorage.getItem(LOCATED_KEY)).toBe("1");

  stubBrowser({ permission: "prompt", getCurrentPosition: failWith(1) });
  requestOrigin(onStatus);
  expect(onStatus).toHaveBeenLastCalledWith("denied");
  expect(localStorage.getItem(LOCATED_KEY)).toBeNull();
});

test("the hook locates a returning visitor on entry only when asked to", async () => {
  const locate = stubBrowser({ permission: "granted", getCurrentPosition: fixAt(61.5, 23.76) });

  const manual = renderHook(() => useLocationStatus());
  await Promise.resolve();
  expect(locate).not.toHaveBeenCalled();
  expect(manual.result.current.status).toBe("idle");
  manual.unmount();

  const auto = renderHook(() => useLocationStatus({ auto: true }));
  await waitFor(() => expect(auto.result.current.status).toBe("granted"));
  expect(locate).toHaveBeenCalledTimes(1);
  expect(auto.result.current.origin).toEqual({ lat: 61.5, lon: 23.76 });
});

test("the hook leaves a first-time visitor alone", async () => {
  const locate = stubBrowser({ permission: "prompt" });
  const { result } = renderHook(() => useLocationStatus({ auto: true }));
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(locate).not.toHaveBeenCalled();
  expect(result.current.status).toBe("idle");
});
