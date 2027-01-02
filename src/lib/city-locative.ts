import { inflectPlace } from "taivuta/place";

/** Villages the inflection library gets wrong. Keys are lowercase. */
const OVERRIDES: Record<string, string> = {
  godby: "Godbyssä",
  inkeroinen: "Inkeroisissa",
  littoinen: "Littoisissa",
  läyliäinen: "Läyliäisissä",
  piispanristi: "Piispanristillä",
  taalintehdas: "Taalintehtaalla",
};

/** One word, or words joined with hyphens. Skips "Koski Tl", "Lieto As" and the like. */
const PLAIN_NAME = /^\p{Lu}\p{Ll}+(-\p{Lu}\p{Ll}+)*$/u;

/**
 * "Helsinki" → "Helsingissä", "Tampere" → "Tampereella".
 * Null when the name is not safe to inflect. Callers then use wording without the city.
 */
export function cityLocative(city: string | null): string | null {
  const name = city?.trim();
  if (!name || !PLAIN_NAME.test(name)) return null;
  return OVERRIDES[name.toLocaleLowerCase("fi")] ?? inflectPlace(name, "local");
}
