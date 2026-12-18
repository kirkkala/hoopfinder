import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Court } from "@/lib/courts";
import { getKolkkiCourts } from "@/lib/sources/kolkki";
import { getLipasCourts } from "@/lib/sources/lipas";
import { getOsmCourts } from "@/lib/sources/osm";
import { enrichOsmPlaces } from "@/lib/sources/osm-places";

type SourceSnapshot = { fetchedAt: string; courts: Court[] };
/** Kolkki is optional and only fetched on request, so a weekly refresh never calls Google. */
type Snapshot = { lipas: SourceSnapshot; osm: SourceSnapshot; kolkki?: SourceSnapshot };

const outFile = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "courts.json");

function parseArgs(argv: string[]) {
  const lipasOnly = argv.includes("--lipas-only");
  const osmOnly = argv.includes("--osm-only");
  const osmPlaces = argv.includes("--osm-places");
  const kolkkiOnly = argv.includes("--kolkki-only");
  if ([lipasOnly, osmOnly, osmPlaces, kolkkiOnly].filter(Boolean).length > 1) {
    throw new Error("Use only one of --lipas-only, --osm-only, --osm-places, --kolkki-only.");
  }
  return {
    fetchLipas: !osmOnly && !osmPlaces && !kolkkiOnly,
    fetchOsm: !lipasOnly && !osmPlaces && !kolkkiOnly,
    fetchKolkki: kolkkiOnly,
    osmPlaces,
  };
}

async function main() {
  const { fetchLipas, fetchOsm, fetchKolkki, osmPlaces } = parseArgs(process.argv.slice(2));
  const previous = await readPrevious();

  const lipas = fetchLipas
    ? await fetchOrKeep("LIPAS", getLipasCourts, previous?.lipas)
    : keepPrevious("LIPAS", previous?.lipas);
  const osm = osmPlaces
    ? await enrichExistingOsm(previous?.osm)
    : fetchOsm
      ? await fetchOrKeep("OpenStreetMap", getOsmCourts, previous?.osm)
      : keepPrevious("OpenStreetMap", previous?.osm);
  const kolkki = fetchKolkki
    ? await fetchOrKeep("Kolkki", () => getKolkkiCourts(previous?.kolkki?.courts), previous?.kolkki)
    : previous?.kolkki;

  if (!lipas || !osm) {
    throw new Error(
      "Need a LIPAS and OSM snapshot. Fix the failing fetch or keep data/courts.json.",
    );
  }

  const nextRaw = formatSnapshot({ lipas, osm, kolkki });
  const previousRaw =
    previous?.lipas && previous.osm
      ? formatSnapshot({ lipas: previous.lipas, osm: previous.osm, kolkki: previous.kolkki })
      : "";
  if (nextRaw === previousRaw) {
    console.log("No court data changes");
    return;
  }

  await mkdir(dirname(outFile), { recursive: true });
  await writeFile(outFile, nextRaw);
  console.log(`Wrote ${outFile}`);
}

function serialize(snapshot: SourceSnapshot): SourceSnapshot {
  return {
    fetchedAt: snapshot.fetchedAt,
    courts: sortCourts(snapshot.courts),
  };
}

function formatSnapshot({ lipas, osm, kolkki }: Snapshot): string {
  const snapshot: Snapshot = { lipas: serialize(lipas), osm: serialize(osm) };
  if (kolkki) snapshot.kolkki = serialize(kolkki);
  return `${JSON.stringify(snapshot, null, 2)}\n`;
}

function sortCourts(courts: Court[]): Court[] {
  return [...courts].sort((a, b) => a.id.localeCompare(b.id));
}

function keepPrevious(
  label: string,
  previous: SourceSnapshot | undefined,
): SourceSnapshot | undefined {
  if (!previous?.courts.length) {
    console.error(`${label} was skipped and there is no previous snapshot.`);
    return undefined;
  }
  console.log(`${label} kept (${previous.courts.length} from ${previous.fetchedAt})`);
  return previous;
}

async function fetchOrKeep(
  label: string,
  fetchCourts: () => Promise<Court[]>,
  previous: SourceSnapshot | undefined,
): Promise<SourceSnapshot | undefined> {
  try {
    console.log(`Fetching ${label}…`);
    const courts = await fetchCourts();
    if (courts.length === 0) throw new Error("no courts");
    if (
      previous &&
      JSON.stringify(sortCourts(previous.courts)) === JSON.stringify(sortCourts(courts))
    ) {
      console.log(`${label} ${courts.length} (unchanged)`);
      return previous;
    }
    console.log(`${label} ${courts.length}`);
    return { fetchedAt: new Date().toISOString(), courts };
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    if (!previous?.courts.length) {
      console.error(`${label} failed (${message}) and there is no previous snapshot.`);
      return undefined;
    }
    console.warn(
      `${label} failed (${message}); keeping ${previous.courts.length} courts from ${previous.fetchedAt}`,
    );
    return previous;
  }
}

async function enrichExistingOsm(
  previous: SourceSnapshot | undefined,
): Promise<SourceSnapshot | undefined> {
  if (!previous?.courts.length) {
    console.error("OpenStreetMap place enrich needs an existing snapshot.");
    return undefined;
  }
  console.log(`Enriching ${previous.courts.length} OSM courts from Nominatim`);
  const courts = await enrichOsmPlaces(previous.courts);
  if (JSON.stringify(sortCourts(previous.courts)) === JSON.stringify(sortCourts(courts))) {
    console.log("OpenStreetMap places unchanged");
    return previous;
  }
  console.log(`OpenStreetMap places updated (${courts.length})`);
  return { fetchedAt: new Date().toISOString(), courts };
}

async function readPrevious(): Promise<Partial<Snapshot> | null> {
  try {
    return JSON.parse(await readFile(outFile, "utf8")) as Partial<Snapshot>;
  } catch {
    return null;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
