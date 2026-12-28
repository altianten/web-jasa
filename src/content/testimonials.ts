import type { Localized } from "@/i18n";

export interface Testimonial {
  quote: Localized;
  name: string;
  role: Localized;
}

/**
 * Isi hanya dengan testimoni asli yang sudah diizinkan kliennya.
 * Selama daftar ini kosong, bagian testimoni di beranda tidak ditampilkan.
 *
 * Contoh bentuknya:
 * {
 *   quote: { id: "Isi testimoni.", en: "The testimonial." },
 *   name: "Nama klien",
 *   role: { id: "Jabatan, nama usaha", en: "Role, business name" },
 * }
 */
export const testimonials: Testimonial[] = [];
