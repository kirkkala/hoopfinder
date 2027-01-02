"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { Coordinates } from "@/lib/geo";

export type LocationStatus = "idle" | "pending" | "granted" | "denied" | "unavailable";

const ORIGIN_KEY = "hoopfinder-origin";
/** Set in this browser once the visitor has shared a location. Cleared when they block it. */
const LOCATED_KEY = "hoopfinder-located";
/** `GeolocationPositionError.PERMISSION_DENIED` */
const PERMISSION_DENIED = 1;
const listeners = new Set<() => void>();
let snapshot: { raw: string | null; value: Coordinates | null } | undefined;

function emit() {
  for (const listener of listeners) listener();
}

export function readOrigin(): Coordinates | null {
  try {
    const raw = sessionStorage.getItem(ORIGIN_KEY);
    if (snapshot && snapshot.raw === raw) {
      return snapshot.value;
    }
    let value: Coordinates | null = null;
    if (raw) {
      const saved = JSON.parse(raw) as { lat?: unknown; lon?: unknown };
      if (Number.isFinite(saved.lat) && Number.isFinite(saved.lon)) {
        value = { lat: saved.lat as number, lon: saved.lon as number };
      }
    }
    snapshot = { raw, value };
    return value;
  } catch {
    return null;
  }
}

export function writeOrigin(coords: Coordinates) {
  try {
    const raw = JSON.stringify(coords);
    sessionStorage.setItem(ORIGIN_KEY, raw);
    snapshot = { raw, value: coords };
    emit();
  } catch {
    // Ignore quota / private-mode failures.
  }
}

export function subscribeOrigin(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

export function useOrigin(): Coordinates | null {
  return useSyncExternalStore(subscribeOrigin, readOrigin, () => null);
}

export function requestOrigin(onStatus: (status: Exclude<LocationStatus, "idle">) => void) {
  if (!navigator.geolocation) {
    onStatus("unavailable");
    return;
  }

  onStatus("pending");
  navigator.geolocation.getCurrentPosition(
    (position) => {
      writeOrigin({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      });
      rememberLocated(true);
      onStatus("granted");
    },
    (error) => {
      // A timeout or a missing signal is not a refusal. Only a refusal stops the automatic requests.
      if (error.code !== PERMISSION_DENIED) {
        onStatus("unavailable");
        return;
      }
      rememberLocated(false);
      onStatus("denied");
    },
    { enableHighAccuracy: true, timeout: 10_000 },
  );
}

function rememberLocated(located: boolean) {
  try {
    if (located) localStorage.setItem(LOCATED_KEY, "1");
    else localStorage.removeItem(LOCATED_KEY);
  } catch {
    // Ignore quota / private-mode failures.
  }
}

function hasLocatedBefore(): boolean {
  try {
    return localStorage.getItem(LOCATED_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * True when the location can be fetched without the visitor pressing the button:
 * the browser already allows it, or the visitor has shared a location here before.
 * A first-time visitor is never asked on page load.
 */
export async function canLocateOnEntry(): Promise<boolean> {
  if (!navigator.geolocation) return false;
  let state: PermissionState | null = null;
  try {
    state = (await navigator.permissions.query({ name: "geolocation" })).state;
  } catch {
    // The browser cannot tell. The saved choice decides.
  }
  if (state === "denied") return false;
  return state === "granted" || hasLocatedBefore();
}

/** Pass `auto` to fetch the location on entry for a visitor who has allowed it before. */
export function useLocationStatus({ auto = false }: { auto?: boolean } = {}) {
  const origin = useOrigin();
  const [status, setStatus] = useState<LocationStatus>("idle");
  const resolved: LocationStatus = status === "idle" && origin ? "granted" : status;

  useEffect(() => {
    if (!auto) return;
    let cancelled = false;
    void canLocateOnEntry().then((allowed) => {
      if (allowed && !cancelled) requestOrigin(setStatus);
    });
    return () => {
      cancelled = true;
    };
  }, [auto]);

  const request = useCallback(() => {
    requestOrigin(setStatus);
  }, []);

  return { origin, status: resolved, request };
}
