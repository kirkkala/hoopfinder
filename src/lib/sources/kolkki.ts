import { USER_AGENT } from "@/lib/constants";
import { type Court, emptyAmenities } from "@/lib/courts";
import { applyHit, type NominatimHit } from "@/lib/sources/osm-places";

/**
 * Public Google My Maps kept by Kolkki joka koriin. Each one exports as KML without a login.
 * Icon ids to leave out differ by map, because each map has its own legend.
 */
export type KolkkiMap = { mid: string; city: string; skipIcons: string[] };

export const KOLKKI_MAPS: KolkkiMap[] = [
  // Helsinki: an X icon is a hoop that no longer exists.
  { mid: "1iHrbplK-D5Hh2Qc4M7ZI5v8ORgaUbrs", city: "Helsinki", skipIcons: ["1898"] },
  // Tampere: an X icon is a poor hoop that still stands. The heart is Nokia Arena, indoors.
  { mid: "1QWjMbOucYJWjZsG9HruSEYlMhJfA6Fg", city: "Tampere", skipIcons: ["1592"] },
];

/** Grey pins are gone and purple pins are private, on every map. */
const SKIP_COLORS = ["757575", "9C27B0"];

const SURFACES: Array<[RegExp, string]> = [
  [/asfaltti|asphalt/i, "asphalt"],
  [/tekonurmi|artificial turf/i, "artificial-turf"],
  [/hiekka|sand/i, "sand"],
  [/muovi|plastic|pääl+yste|massa/i, "synthetic"],
];

/** "2 koria", "1 minikori", "4 säädettävää koria", "2 pre-school hoops". */
const HOOPS = /(\d+)\s*(?:[\p{L}-]+\s+)?[\p{L}-]*(?:kori|hoop)/giu;

const REVERSE = "https://nominatim.openstreetmap.org/reverse";
/** Nominatim allows one request a second. */
const REVERSE_GAP_MS = 1_100;
/** Stop asking when Nominatim is down. The hoops left over are tried on the next run. */
const REVERSE_MAX_FAILURES = 3;

/** `previous` is the last snapshot. Its addresses are reused, so only new hoops are looked up. */
export async function getKolkkiCourts(previous: Court[] = []): Promise<Court[]> {
  const courts: Court[] = [];
  for (const map of KOLKKI_MAPS) {
    const response = await fetch(`https://www.google.com/maps/d/kml?mid=${map.mid}&forcekml=1`, {
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`Kolkki map ${map.city} failed with ${response.status}`);
    const found = parseKolkkiKml(await response.text(), map);
    if (found.length === 0) throw new Error(`Kolkki map ${map.city} had no hoops`);
    console.log(`Kolkki ${map.city} ${found.length}`);
    courts.push(...found);
  }
  return fillPlaces(courts, previous);
}

/**
 * A pin has only a position. Nominatim gives the nearest street, district and municipality.
 * The map's own city and postcode stay when Nominatim has nothing better.
 */
async function fillPlaces(courts: Court[], previous: Court[]): Promise<Court[]> {
  const known = new Map(previous.filter(hasPlace).map((court) => [court.id, court]));
  const pending = courts.filter((court) => !known.has(court.id)).length;
  if (pending > 0) console.log(`Nominatim reverse lookup for ${pending} Kolkki hoops`);

  const placed: Court[] = [];
  let lookups = 0;
  let failures = 0;
  for (const court of courts) {
    const before = known.get(court.id);
    if (before) {
      placed.push({
        ...court,
        address: before.address,
        postalCode: court.postalCode ?? before.postalCode,
        city: before.city,
        neighborhood: before.neighborhood,
      });
      continue;
    }
    if (failures >= REVERSE_MAX_FAILURES) {
      placed.push(court);
      continue;
    }
    if (lookups > 0) await sleep(REVERSE_GAP_MS);
    lookups += 1;
    const hit = await reverseLookup(court);
    if (!hit) {
      failures += 1;
      placed.push(court);
      continue;
    }
    failures = 0;
    const found = applyHit({ ...court, city: null }, hit);
    placed.push({ ...found, city: found.city ?? court.city });
  }
  if (failures >= REVERSE_MAX_FAILURES) {
    console.warn("Nominatim keeps failing; the remaining Kolkki hoops have no address yet");
  }
  return placed;
}

function hasPlace(court: Court): boolean {
  return Boolean(court.address || court.neighborhood);
}

async function reverseLookup(court: Court): Promise<NominatimHit | null> {
  try {
    const url = new URL(REVERSE);
    url.searchParams.set("lat", String(court.lat));
    url.searchParams.set("lon", String(court.lon));
    url.searchParams.set("format", "json");
    url.searchParams.set("addressdetails", "1");
    url.searchParams.set("accept-language", "fi");
    url.searchParams.set("zoom", "18");
    const response = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": USER_AGENT },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return null;
    const hit = (await response.json()) as NominatimHit;
    return hit.address ? hit : null;
  } catch {
    return null;
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function parseKolkkiKml(xml: string, map: Pick<KolkkiMap, "city" | "skipIcons">): Court[] {
  const courts = new Map<string, Court>();
  for (const placemark of xml.split("<Placemark>").slice(1)) {
    const court = toCourt(placemark, map);
    if (court) courts.set(court.id, court);
  }
  return [...courts.values()];
}

function toCourt(placemark: string, map: Pick<KolkkiMap, "city" | "skipIcons">): Court | null {
  const style = /<styleUrl>#icon-(\d+)-([0-9A-Fa-f]{6})/.exec(placemark);
  if (style && (map.skipIcons.includes(style[1]) || SKIP_COLORS.includes(style[2].toUpperCase()))) {
    return null;
  }

  const point = /<coordinates>\s*(-?[\d.]+),(-?[\d.]+)/.exec(placemark);
  if (!point) return null;
  const lon = Number(point[1]);
  const lat = Number(point[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;

  const title = tagText(placemark, "name").replace(/\s+/g, " ").trim();
  const postal = /\s*\((\d{5})\)$/.exec(title);
  const name = postal ? title.slice(0, postal.index).trim() : title;
  if (!name) return null;

  // The first Helsinki line is the creator's own running number, not a fact about the hoop.
  const lines = tagText(placemark, "description")
    .split(/<br\s*\/?>/i)
    .map((line) => line.trim())
    .filter((line) => line && !/^kol+k+i nro/i.test(line));
  const notes = lines.join("; ");
  const hoops = [...notes.matchAll(HOOPS)].reduce((total, match) => total + Number(match[1]), 0);

  return {
    id: kolkkiCourtId(lat, lon),
    source: "kolkki",
    name,
    nameFi: name,
    status: "active",
    address: null,
    postalCode: postal ? postal[1] : null,
    city: map.city,
    neighborhood: null,
    lat,
    lon,
    comment: notes || null,
    website: null,
    constructionYear: null,
    owner: null,
    admin: null,
    amenities: {
      ...emptyAmenities(),
      fieldType: hoops > 0 ? `${hoops} hoop${hoops === 1 ? "" : "s"}` : null,
      surfaceMaterial: SURFACES.filter(([pattern]) => pattern.test(notes)).map(([, code]) => code),
    },
  };
}

/** The maps carry no ids, so the pin position to about a metre is the id. */
function kolkkiCourtId(lat: number, lon: number): string {
  return `kolkki-${Math.round(lat * 1e5)}${Math.round(lon * 1e5)}`;
}

function tagText(xml: string, tag: string): string {
  const match = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(xml);
  if (!match) return "";
  const cdata = /^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/.exec(match[1]);
  if (cdata) return cdata[1];
  return match[1]
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
}
