import { fillTemplate, getDictionary, type Locale } from "@/i18n";
import { ALL_FIELDS, FIELD_PARAMETER } from "@/lib/project-fields";

const MOVE: KeyframeAnimationOptions = { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

/** Kartu yang tetap tampil bergeser dari tempat lamanya, kartu baru muncul perlahan. */
const animateChange = (cards: HTMLElement[], change: () => void): void => {
  cards.forEach((card) => card.getAnimations().forEach((animation) => animation.cancel()));
  const previousPositions = new Map(
    cards.filter((card) => !card.hidden).map((card) => [card, card.getBoundingClientRect()]),
  );
  change();
  if (reducedMotion.matches) return;

  const moves = cards
    .filter((card) => !card.hidden)
    .map((card) => ({
      card,
      from: previousPositions.get(card),
      to: card.getBoundingClientRect(),
    }));
  moves.forEach(({ card, from, to }) => {
    const start = from
      ? { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }
      : { opacity: 0, transform: "translateY(1.5rem)" };
    card.animate([start, { opacity: 1, transform: "none" }], MOVE);
  });
};

export const initProjectFilter = (form: HTMLFormElement): void => {
  const text = getDictionary(document.documentElement.lang as Locale).work;
  const status = form.querySelector<HTMLElement>("[data-filter-status]")!;
  const inputs = [...form.querySelectorAll<HTMLInputElement>('[name="field"]')];
  const cards = [...document.querySelectorAll<HTMLElement>("[data-project-card]")];

  const readSelection = (): string => inputs.find(({ checked }) => checked)?.value ?? ALL_FIELDS;

  const render = (): void => {
    const field = readSelection();
    cards.forEach((card) => {
      card.hidden = field !== ALL_FIELDS && !card.dataset.fields!.split(" ").includes(field);
    });
  };

  /** Pilihan ikut tersimpan di alamat, jadi tetap sama saat dibagikan atau kembali dari proyek. */
  const saveToUrl = (): void => {
    const url = new URL(location.href);
    const field = readSelection();
    if (field === ALL_FIELDS) url.searchParams.delete(FIELD_PARAMETER);
    else url.searchParams.set(FIELD_PARAMETER, field);
    history.replaceState(history.state, "", url);
  };

  const fieldFromUrl = new URLSearchParams(location.search).get(FIELD_PARAMETER);
  const initialInput = inputs.find(({ value }) => value === fieldFromUrl) ?? inputs[0];
  initialInput.checked = true;
  render();

  form.addEventListener("change", () => {
    saveToUrl();
    animateChange(cards, render);
    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = fillTemplate(text.filterStatus, { count: String(count) });
  });
  form.addEventListener("submit", (event) => event.preventDefault());
};
