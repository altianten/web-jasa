/** Data pemilik website. Ubah kontak, tautan, dan jam kerja cukup di sini. */
export const siteConfig = {
  name: "Ian",
  fullName: "Muhammad Septian Nugroho",
  email: "altianten@gmail.com",
  whatsappNumber: "62895640916600",
  portfolioUrl: "https://altianten.github.io/",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-septian-nugroho/",
  githubUrl: "https://github.com/altianten",
  cvUrl: {
    id: "https://altianten.github.io/cv/muhammad-septian-nugroho-cv-id.pdf",
    en: "https://altianten.github.io/cv/muhammad-septian-nugroho-cv-en.pdf",
  },
  workingHours: { start: 9, end: 18, timeZone: "Asia/Makassar", timeZoneLabel: "WITA" },
} as const;

/** Kurs kasar untuk perkiraan USD di halaman bahasa Inggris. Perbarui sesekali. */
export const RUPIAH_PER_USD = 18_000;
