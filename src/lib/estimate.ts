import type { PriceRange } from "./currency";

export interface WeekRange {
  min: number;
  max: number;
}

/** Tambahan biaya kalau proyek harus selesai lebih cepat dari jadwal normal. */
export const RUSH_SURCHARGE = 0.25;

const PRICE_STEP = 50_000;

const roundPrice = (amount: number): number => Math.round(amount / PRICE_STEP) * PRICE_STEP;

export const sumPrices = (prices: PriceRange[], isRush = false): PriceRange => {
  const multiplier = isRush ? 1 + RUSH_SURCHARGE : 1;
  const total = prices.reduce(
    (sum, price) => ({ min: sum.min + price.min, max: sum.max + price.max }),
    { min: 0, max: 0 },
  );
  return { min: roundPrice(total.min * multiplier), max: roundPrice(total.max * multiplier) };
};

/** Rentang gabungan: dari nilai terendah sampai tertinggi. */
export const spanRanges = <T extends PriceRange | WeekRange>(ranges: T[]) => ({
  min: Math.min(...ranges.map((range) => range.min)),
  max: Math.max(...ranges.map((range) => range.max)),
});

/** Contoh: "1 week" atau "2–3 weeks". Bentuk tunggal hanya dipakai untuk tepat satu minggu. */
export const formatWeeks = (
  { min, max }: WeekRange,
  units: { week: string; weeks: string },
): string =>
  min === max ? `${min} ${min === 1 ? units.week : units.weeks}` : `${min}–${max} ${units.weeks}`;
