import { afterEach, expect, test, vi } from "vitest";
import { getKolkkiCourts, KOLKKI_MAPS, parseKolkkiKml } from "./kolkki";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function placemark(name: string, description: string, style: string, coordinates: string) {
  return `<Placemark>
        <name>${name}</name>
        <description>${description}</description>
        <styleUrl>#${style}</styleUrl>
        <Point>
          <coordinates>
            ${coordinates},0
          </coordinates>
        </Point>
      </Placemark>`;
}

function kml(...placemarks: string[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Kolkki Joka Koriin</name>
    <description><![CDATA[Black = done<br>Grey = there used to be a basket here]]></description>
    <Folder>
      <name>HKI done</name>
      ${placemarks.join("\n      ")}
    </Folder>
  </Document>
</kml>`;
}

const helsinki = { city: "Helsinki", skipIcons: ["1898"] };
const tampere = { city: "Tampere", skipIcons: ["1592"] };

test("reads name, postcode, hoop count and surface from a Helsinki pin", () => {
  const [court, mixed, bare] = parseKolkkiKml(
    kml(
      placemark(
        "Aurinkolahden uimaranta (00990)",
        "<![CDATA[Kolkki Nro. 001 & 002<br>2 koria, tekonurmi]]>",
        "icon-1520-000000",
        "25.1607,60.20295",
      ),
      placemark(
        "Koulu &amp; puisto\n (00200)",
        "<![CDATA[Kollkki Nro. 144 & 145<br>4 säädettävää koria, asfaltti<br>2 minikoria, hiekka]]>",
        "icon-1520-000000",
        "24.9,60.16",
      ),
      placemark("Vartiokylän ala-asteen koulu", "", "icon-1520-000000", "25.09,60.22"),
    ),
    helsinki,
  );

  expect(court).toMatchObject({
    id: "kolkki-60202952516070",
    source: "kolkki",
    name: "Aurinkolahden uimaranta",
    nameFi: "Aurinkolahden uimaranta",
    status: "active",
    postalCode: "00990",
    city: "Helsinki",
    lat: 60.20295,
    lon: 25.1607,
    comment: "2 koria, tekonurmi",
  });
  expect(court.amenities.fieldType).toBe("2 hoops");
  expect(court.amenities.surfaceMaterial).toEqual(["artificial-turf"]);

  expect(mixed.name).toBe("Koulu & puisto");
  expect(mixed.comment).toBe("4 säädettävää koria, asfaltti; 2 minikoria, hiekka");
  expect(mixed.amenities.fieldType).toBe("6 hoops");
  expect(mixed.amenities.surfaceMaterial).toEqual(["asphalt", "sand"]);

  expect(bare.postalCode).toBeNull();
  expect(bare.comment).toBeNull();
  expect(bare.amenities.fieldType).toBeNull();
  expect(bare.amenities.surfaceMaterial).toEqual([]);
});

test("leaves out removed and private hoops, by each map's own legend", () => {
  const pins = kml(
    placemark("Open", "1 hoop on asphalt", "icon-1520-000000", "23.76,61.49"),
    placemark("With X", "2 minihoops on sand", "icon-1898-000000", "23.77,61.49"),
    placemark("Gone", "1 kori", "icon-1898-757575", "23.78,61.49"),
    placemark("Private", "1 kori", "icon-1520-9C27B0", "23.79,61.49"),
    placemark("Nokia Arena", "2 hoops", "icon-1592-0F9D58", "23.80,61.49"),
  );

  expect(parseKolkkiKml(pins, helsinki).map((court) => court.name)).toEqual([
    "Open",
    "Nokia Arena",
  ]);
  const inTampere = parseKolkkiKml(pins, tampere);
  expect(inTampere.map((court) => court.name)).toEqual(["Open", "With X"]);
  expect(inTampere[0].amenities.fieldType).toBe("1 hoop");
  expect(inTampere[1].amenities.surfaceMaterial).toEqual(["sand"]);
});

function stubMaps(reverse: (url: URL) => Response) {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.useFakeTimers();
  // The first map has two hoops and the second has one.
  const fetchMock = vi.fn(async (input: string | URL) => {
    const url = new URL(String(input));
    if (url.hostname === "nominatim.openstreetmap.org") return reverse(url);
    return new Response(
      url.searchParams.get("mid") === KOLKKI_MAPS[0].mid
        ? kml(
            placemark("Koulu (00990)", "1 kori", "icon-1520-000000", "25.1,60.2"),
            placemark("Puisto", "1 kori", "icon-1520-000000", "25.2,60.2"),
          )
        : kml(placemark("Kenttä", "1 hoop", "icon-1520-000000", "23.7,61.5")),
    );
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function load(previous?: Parameters<typeof getKolkkiCourts>[0]) {
  const pending = getKolkkiCourts(previous);
  await vi.runAllTimersAsync();
  return pending;
}

test("fills street, district and municipality from Nominatim for hoops it has not seen", async () => {
  const fetchMock = stubMaps((url) =>
    url.searchParams.get("lon") === "25.2"
      ? Response.json({ error: "Unable to geocode" })
      : Response.json({
          address: {
            road: "Koulutie",
            house_number: "5",
            suburb: "Vuosaari",
            city: "Vantaa",
            postcode: "01200",
          },
        }),
  );

  const first = await load();
  expect(first.map((court) => court.city)).toEqual(["Vantaa", "Helsinki", "Vantaa"]);
  expect(first[0]).toMatchObject({
    address: "Koulutie 5",
    neighborhood: "Vuosaari",
    postalCode: "00990",
  });
  expect(first[1]).toMatchObject({ address: null, neighborhood: null, postalCode: null });
  expect(first[2].postalCode).toBe("01200");
  expect(String(fetchMock.mock.calls[0][0])).toContain(`mid=${KOLKKI_MAPS[0].mid}`);
  const reverseCalls = () =>
    fetchMock.mock.calls.filter(([url]) => String(url).includes("/reverse")).length;
  expect(reverseCalls()).toBe(3);

  fetchMock.mockClear();
  const second = await load(first);
  expect(second).toEqual(first);
  // Only the hoop Nominatim could not place is asked about again.
  expect(reverseCalls()).toBe(1);
});

test("keeps the map's city when Nominatim is down, and stops asking", async () => {
  const fetchMock = stubMaps(() => new Response("busy", { status: 503 }));
  const courts = await load();
  expect(courts.map((court) => court.city)).toEqual(["Helsinki", "Helsinki", "Tampere"]);
  expect(courts.every((court) => court.address === null)).toBe(true);
  expect(fetchMock).toHaveBeenCalledTimes(5);
});

test("fails when a map comes back empty", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(kml())),
  );
  await expect(getKolkkiCourts()).rejects.toThrow("had no hoops");
});
