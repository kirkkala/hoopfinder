/** Safe-harbour credit: the word OpenStreetMap links here, which states the ODbL. */
export const OSM_COPYRIGHT_URL = "https://www.openstreetmap.org/copyright";

export type OsmElementType = "node" | "way" | "relation";

export function parseOsmCourtId(id: string): { type: OsmElementType; osmId: string } | null {
  const match = /^(node|way|relation)-(\d+)$/.exec(id);
  if (!match) return null;
  return { type: match[1] as OsmElementType, osmId: match[2] };
}

/** Tomi Waltari's Unicef fundraiser, linked from the thanks on the home page. */
export const KOLKKI_FUNDRAISER_URL = "https://www.unicefkerays.fi/fundraisers/tomi-waltari";

/** Digits of a `kolkki-…` court id, or null for any other id. */
export function kolkkiCourtKey(id: string): string | null {
  return /^kolkki-(\d+)$/.exec(id)?.[1] ?? null;
}

/**
 * Kolkki joka koriin hoops stay off the site until Tomi Waltari has agreed to the launch.
 * The hoops stay in `data/courts.json`. Set this to true to show them and the thanks on the home page.
 */
export const KOLKKI_ENABLED: boolean = false;

/** Order is priority: a later source only adds courts that the earlier ones do not have. */
const ALL_COURT_SOURCES = [
  {
    id: "lipas",
    label: "Lipas.fi",
    shortLabel: "Lipas",
    href: "https://www.lipas.fi",
    required: true,
    listingUrl: (id: string) => `https://www.lipas.fi/liikuntapaikat/${id}`,
  },
  {
    id: "osm",
    label: "OpenStreetMap",
    shortLabel: "OSM",
    href: OSM_COPYRIGHT_URL,
    required: false,
    listingUrl: (id: string) => {
      const parsed = parseOsmCourtId(id);
      return parsed ? `https://www.openstreetmap.org/${parsed.type}/${parsed.osmId}` : null;
    },
  },
  {
    id: "kolkki",
    label: "Kolkki joka koriin",
    shortLabel: "Kolkki",
    href: "https://www.instagram.com/kolkkijokakoriin",
    required: false,
    // A My Maps pin has no address of its own to link to.
    listingUrl: (_id: string) => null,
  },
] as const;

/** The sources the site loads and credits. */
export const COURT_SOURCES = ALL_COURT_SOURCES.filter(
  (source) => KOLKKI_ENABLED || source.id !== "kolkki",
);

export const DATA_CREDITS = [
  ...COURT_SOURCES.map((source) => ({
    id: source.id,
    label: source.label,
    href: source.href,
  })),
  {
    id: "nominatim",
    label: "Nominatim",
    href: "https://nominatim.org/",
  },
] as const;

export type CourtSourceId = (typeof ALL_COURT_SOURCES)[number]["id"];

/** Looks a source up by id, whether or not the site is showing it. */
export function courtSource(id: string) {
  return ALL_COURT_SOURCES.find((source) => source.id === id);
}

export function sourceListingUrl(sourceId: string, courtId: string): string | null {
  const source = courtSource(sourceId);
  return source?.listingUrl(courtId) ?? null;
}
