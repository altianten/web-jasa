import { siteConfig } from "@/config/site";
import { fillTemplate, getDictionary, type Locale } from "@/i18n";

const REFRESH_INTERVAL = 30_000;
const WEEKEND_DAYS = ["Sat", "Sun"];
const SUNRISE_HOUR = 6;
const SUNSET_HOUR = 18;

export interface LocalTime {
  hour: number;
  minute: number;
  /** Contoh: "09:05" */
  label: string;
  isWorking: boolean;
  isDaylight: boolean;
}

const { start, end, timeZone } = siteConfig.workingHours;
const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const readLocalTime = (): LocalTime => {
  const parts = Object.fromEntries(
    formatter.formatToParts(new Date()).map(({ type, value }) => [type, value]),
  );
  const hour = Number(parts.hour);
  return {
    hour,
    minute: Number(parts.minute),
    label: `${parts.hour}:${parts.minute}`,
    isWorking: !WEEKEND_DAYS.includes(parts.weekday) && hour >= start && hour < end,
    isDaylight: hour >= SUNRISE_HOUR && hour < SUNSET_HOUR,
  };
};

/** Memanggil `update` sekarang, lalu berkala, dengan jam di tempat kerja pemilik website. */
export const watchLocalTime = (update: (time: LocalTime) => void): void => {
  const refresh = () => update(readLocalTime());
  refresh();
  setInterval(refresh, REFRESH_INTERVAL);
};

/** Menampilkan jam setempat dan apakah sekarang masih jam kerja. */
export const initAvailability = (element: HTMLElement): void => {
  const text = getDictionary(document.documentElement.lang as Locale).contact;
  watchLocalTime(({ label, isWorking }) => {
    element.textContent = fillTemplate(isWorking ? text.available : text.away, { time: label });
  });
};
