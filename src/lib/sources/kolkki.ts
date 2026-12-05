import { type Court, emptyAmenities } from "@/lib/courts";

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

export async function getKolkkiCourts(): Promise<Court[]> {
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
  return courts;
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
