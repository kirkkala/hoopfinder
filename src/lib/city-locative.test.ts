import { expect, test } from "vitest";
import { cityLocative } from "./city-locative";

test("city names take the form that answers 'where'", () => {
  expect(cityLocative("Helsinki")).toBe("Helsingissä");
  expect(cityLocative("Tampere")).toBe("Tampereella");
  expect(cityLocative("Lahti")).toBe("Lahdessa");
  expect(cityLocative("Vantaa")).toBe("Vantaalla");
  expect(cityLocative("Virrat")).toBe("Virroilla");
  expect(cityLocative("Uusikaupunki")).toBe("Uudessakaupungissa");
  expect(cityLocative(" Hamina ")).toBe("Haminassa");
});

test("villages the library misses use the corrected form", () => {
  expect(cityLocative("Littoinen")).toBe("Littoisissa");
  expect(cityLocative("Taalintehdas")).toBe("Taalintehtaalla");
});

test("names that are not a plain place name are left alone", () => {
  expect(cityLocative(null)).toBeNull();
  expect(cityLocative("")).toBeNull();
  expect(cityLocative("Koski Tl")).toBeNull();
  expect(cityLocative("Lieto As")).toBeNull();
  expect(cityLocative("VANTAA")).toBeNull();
});
