/** Menjaga posisi baca saat pengunjung berganti bahasa. */
interface ReadingPosition {
  sectionId: string;
  offset: number;
}

const STORAGE_KEY = "reading-position";

const findCurrentSection = (): HTMLElement | undefined =>
  [...document.querySelectorAll<HTMLElement>("main section[id]")]
    .reverse()
    .find((section) => section.getBoundingClientRect().top <= window.innerHeight / 3);

const savePosition = (): void => {
  const section = findCurrentSection();
  if (!section) return;
  const position: ReadingPosition = {
    sectionId: section.id,
    offset: -section.getBoundingClientRect().top,
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(position));
};

const restorePosition = (): void => {
  const savedPosition = sessionStorage.getItem(STORAGE_KEY);
  if (!savedPosition) return;
  sessionStorage.removeItem(STORAGE_KEY);

  const { sectionId, offset } = JSON.parse(savedPosition) as ReadingPosition;
  const section = document.getElementById(sectionId);
  if (!section) return;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: sectionTop + offset, behavior: "instant" });
};

document.querySelectorAll<HTMLAnchorElement>("[data-language-link]").forEach((link) => {
  link.addEventListener("click", () => {
    link.search = location.search;
    savePosition();
  });
});

restorePosition();
