import { watchLocalTime } from "@/scripts/local-time";

const DEGREES_PER_HOUR = 30;
const DEGREES_PER_MINUTE = 6;

/** Menyamakan jam dinding, langit di jendela, dan lampu meja dengan waktu sebenarnya. */
export const initWorkspace = (workspace: HTMLElement): void => {
  const hourHand = workspace.querySelector<SVGElement>("[data-hour-hand]")!;
  const minuteHand = workspace.querySelector<SVGElement>("[data-minute-hand]")!;

  watchLocalTime(({ hour, minute, isDaylight }) => {
    hourHand.style.rotate = `${(hour + minute / 60) * DEGREES_PER_HOUR}deg`;
    minuteHand.style.rotate = `${minute * DEGREES_PER_MINUTE}deg`;
    workspace.dataset.sky = isDaylight ? "day" : "night";
  });
};
