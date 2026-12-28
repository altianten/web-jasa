import { defaultLocale, type Locale } from "@/i18n";

/** Alamat tiap halaman tanpa awalan bahasa. Sama untuk semua bahasa. */
export const pagePaths = {
  home: "/",
  services: "/services/",
  work: "/work/",
  estimate: "/estimate/",
  about: "/about/",
  contact: "/contact/",
} as const;

export const SERVICE_PARAMETER = "service";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Menambahkan base path ke berkas di folder public. */
export const assetPath = (path: string): string => `${basePath}${path}`;

/** Membuat alamat halaman sesuai bahasa. `path` diawali "/", contoh: "/work/edutrack/". */
export const localizedPath = (locale: Locale, path: string = pagePaths.home): string =>
  assetPath(locale === defaultLocale ? path : `/${locale}${path}`);

/** Membuka kalkulator dengan layanan tertentu sudah terpilih. */
export const estimatePath = (locale: Locale, serviceId: string): string =>
  `${localizedPath(locale, pagePaths.estimate)}?${SERVICE_PARAMETER}=${serviceId}`;

export const projectPath = (locale: Locale, slug: string): string =>
  localizedPath(locale, `${pagePaths.work}${slug}/`);
