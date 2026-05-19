import type { Locale } from "@/lib/locale";
import pt from "./pt";
import en from "./en";
import es from "./es";

export type { Dictionary } from "./types";

const dictionaries = { pt, en, es };

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.pt;
}

export { pt, en, es };
