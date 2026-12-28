import { services } from "@/content/services";
import { fillTemplate, getDictionary, type Locale } from "@/i18n";
import { whatsappLink } from "@/lib/contact-links";
import { formatPriceRange, formatUsdRange, type PriceRange } from "@/lib/currency";
import { SERVICE_PARAMETER } from "@/lib/paths";
import { formatWeeks, RUSH_SURCHARGE, sumPrices } from "@/lib/estimate";

interface QuoteItem {
  label: string;
  value: string;
}

const COUNT_DURATION = 450;
const COUNT_STEP = 100_000;

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const createItemElement = ({ label, value }: QuoteItem): HTMLLIElement => {
  const item = document.createElement("li");
  for (const content of [label, value]) {
    const span = document.createElement("span");
    span.textContent = content;
    item.append(span);
  }
  return item;
};

/** Angka total bergerak dari nilai lama ke nilai baru. */
const createPriceCounter = (output: HTMLElement, locale: Locale) => {
  let shownPrice: PriceRange | undefined;
  let frameId = 0;

  const show = (price: PriceRange): void => {
    shownPrice = price;
    output.textContent = formatPriceRange(price, locale);
  };

  return (nextPrice: PriceRange): void => {
    cancelAnimationFrame(frameId);
    const startPrice = shownPrice;
    if (!startPrice || reducedMotion.matches) {
      show(nextPrice);
      return;
    }

    const startTime = performance.now();
    const step = (time: number): void => {
      const progress = Math.min(1, Math.max(0, (time - startTime) / COUNT_DURATION));
      if (progress === 1) {
        show(nextPrice);
        return;
      }
      const eased = 1 - (1 - progress) ** 3;
      const interpolate = (from: number, to: number) =>
        Math.round((from + (to - from) * eased) / COUNT_STEP) * COUNT_STEP;
      show({
        min: interpolate(startPrice.min, nextPrice.min),
        max: interpolate(startPrice.max, nextPrice.max),
      });
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
  };
};

export const initEstimator = (form: HTMLFormElement): void => {
  const locale = document.documentElement.lang as Locale;
  const { estimator: text, units } = getDictionary(locale);

  const itemList = form.querySelector<HTMLElement>("[data-quote-items]")!;
  const totalOutput = form.querySelector<HTMLElement>("[data-quote-total]")!;
  const usdOutput = form.querySelector<HTMLElement>("[data-quote-usd]")!;
  const durationOutput = form.querySelector<HTMLElement>("[data-quote-duration]")!;
  const sendLink = form.querySelector<HTMLAnchorElement>("[data-quote-link]")!;
  const optionPanels = form.querySelectorAll<HTMLElement>("[data-service-options]");
  const countToPrice = createPriceCounter(totalOutput, locale);

  const readSelection = () => {
    const values = new FormData(form);
    const service = services.find(({ id }) => id === values.get("service")) ?? services[0];
    const size =
      service.sizes.find(({ id }) => id === values.get(`size-${service.id}`)) ?? service.sizes[0];
    const extraIds = values.getAll(`extra-${service.id}`);
    const extras = service.extras.filter(({ id }) => extraIds.includes(id));
    return { service, size, extras, isRush: values.has("rush") };
  };

  const render = (): void => {
    const { service, size, extras, isRush } = readSelection();

    optionPanels.forEach((panel) => {
      panel.hidden = panel.dataset.serviceOptions !== service.id;
    });

    const items: QuoteItem[] = [
      {
        label: `${service.name[locale]}, ${size.name[locale].toLowerCase()}`,
        value: formatPriceRange(size.price, locale),
      },
      ...extras.map((extra) => ({
        label: extra.name[locale],
        value: formatPriceRange(extra.price, locale),
      })),
    ];
    if (isRush) items.push({ label: text.rush, value: `+${RUSH_SURCHARGE * 100}%` });

    const total = sumPrices([size.price, ...extras.map((extra) => extra.price)], isRush);
    const normalDuration = formatWeeks(size.weeks, units);
    const duration = isRush
      ? fillTemplate(text.rushDuration, { duration: normalDuration })
      : normalDuration;
    const usd = locale === "en" ? `${units.approximately} ${formatUsdRange(total)}` : "";

    itemList.replaceChildren(...items.map(createItemElement));
    countToPrice(total);
    usdOutput.textContent = usd;
    durationOutput.textContent = duration;
    sendLink.href = whatsappLink(
      fillTemplate(text.message, {
        items: items.map(({ label, value }) => `• ${label}: ${value}`).join("\n"),
        price: formatPriceRange(total, locale),
        duration,
      }),
    );
  };

  /** Layanan ikut tersimpan di alamat, jadi tetap terpilih saat tautan dibagikan. */
  const selectServiceFromUrl = (): void => {
    const serviceId = new URLSearchParams(location.search).get(SERVICE_PARAMETER);
    const input = [...form.querySelectorAll<HTMLInputElement>('[name="service"]')].find(
      ({ value }) => value === serviceId,
    );
    if (input) input.checked = true;
  };

  const saveServiceToUrl = (): void => {
    const url = new URL(location.href);
    url.searchParams.set(SERVICE_PARAMETER, readSelection().service.id);
    history.replaceState(history.state, "", url);
  };

  selectServiceFromUrl();
  form.addEventListener("change", () => {
    saveServiceToUrl();
    render();
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  render();
};
