import { expect, test } from "vitest";
import {
  COURT_SOURCES,
  courtSource,
  DATA_CREDITS,
  KOLKKI_ENABLED,
  kolkkiCourtKey,
  parseOsmCourtId,
  sourceListingUrl,
} from "./index";

test("builds the public listing link for a Lipas id and an OSM element", () => {
  expect(sourceListingUrl("lipas", "82547")).toBe("https://www.lipas.fi/liikuntapaikat/82547");
  expect(parseOsmCourtId("way-1095396325")).toEqual({ type: "way", osmId: "1095396325" });
  expect(sourceListingUrl("osm", "way-1095396325")).toBe(
    "https://www.openstreetmap.org/way/1095396325",
  );
  expect(sourceListingUrl("osm", "82547")).toBeNull();
  expect(sourceListingUrl("nominatim", "1")).toBeNull();
  expect(kolkkiCourtKey("kolkki-60202952516070")).toBe("60202952516070");
  expect(kolkkiCourtKey("way-1")).toBeNull();
  expect(sourceListingUrl("kolkki", "kolkki-60202952516070")).toBeNull();
});

test("Kolkki is loaded and credited only when it is switched on", () => {
  const ids = (list: ReadonlyArray<{ id: string }>) => list.map((source) => source.id);
  expect(ids(COURT_SOURCES).includes("kolkki")).toBe(KOLKKI_ENABLED);
  expect(ids(DATA_CREDITS).includes("kolkki")).toBe(KOLKKI_ENABLED);
  expect(ids(COURT_SOURCES).slice(0, 2)).toEqual(["lipas", "osm"]);
  // The source is still known by id, so stored Kolkki rows keep their label.
  expect(courtSource("kolkki")?.label).toBe("Kolkki joka koriin");
});
