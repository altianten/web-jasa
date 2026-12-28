import { RUPIAH_PER_USD } from "@/config/site";
import type { Locale } from "@/i18n";

export interface PriceRange {
  min: number;
  max: number;
}

const MILLION = 1_000_000;
const THOUSAND = 1_000;
const USD_ROUNDING = 10;

const units = {
  id: { thousand: " ribu", million: " juta" },
  en: { thousand: "k", million: " million" },
} as const;

const numberLocale = { id: "id-ID", en: "en-US" } as const;

const formatNumber = (value: number, locale: Locale): string =>
  new Intl.NumberFormat(numberLocale[locale], { maximumFractionDigits: 1 }).format(value);

const formatAmount = (amount: number, locale: Locale): { value: string; unit: string } =>
  amount < MILLION
    ? { value: formatNumber(amount / THOUSAND, locale), unit: units[locale].thousand }
    : { value: formatNumber(amount / MILLION, locale), unit: units[locale].million };

/** Contoh: "Rp2–4,5 juta" atau "Rp500 ribu – 1,5 juta". */
export const formatPriceRange = ({ min, max }: PriceRange, locale: Locale): string => {
  const from = formatAmount(min, locale);
  const to = formatAmount(max, locale);
  return from.unit === to.unit
    ? `Rp${from.value}–${to.value}${to.unit}`
    : `Rp${from.value}${from.unit} – ${to.value}${to.unit}`;
};

/** Contoh: "Rp2 juta" atau "Rp500 ribu". */
export const formatPrice = (amount: number, locale: Locale): string => {
  const { value, unit } = formatAmount(amount, locale);
  return `Rp${value}${unit}`;
};

const toRoundedUsd = (rupiah: number): number =>
  Math.round(rupiah / RUPIAH_PER_USD / USD_ROUNDING) * USD_ROUNDING;

/** Perkiraan dalam dolar untuk pengunjung internasional, contoh: "$110–250". */
export const formatUsdRange = ({ min, max }: PriceRange): string =>
  `$${formatNumber(toRoundedUsd(min), "en")}–${formatNumber(toRoundedUsd(max), "en")}`;
