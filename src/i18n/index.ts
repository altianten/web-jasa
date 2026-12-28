import { en } from "./en";
import { id, type Dictionary } from "./id";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

/** Teks yang tersedia dalam semua bahasa. */
export type Localized<T = string> = Record<Locale, T>;

export const defaultLocale: Locale = "id";

const dictionaries: Record<Locale, Dictionary> = { id, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

export const getOtherLocale = (locale: Locale): Locale => (locale === "id" ? "en" : "id");

/** Dipakai getStaticPaths: bahasa default tanpa awalan, bahasa lain diawali kodenya. */
export const localeRoutes = locales.map((locale) => ({
  params: { locale: locale === defaultLocale ? undefined : locale },
  props: { locale },
}));

/** Mengganti {kunci} di dalam teks dengan nilai yang diberikan. */
export const fillTemplate = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);
