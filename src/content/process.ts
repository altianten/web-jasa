import type { Localized } from "@/i18n";

export interface ProcessStep {
  title: Localized;
  duration: Localized;
  description: Localized;
}

export const processSteps: ProcessStep[] = [
  {
    title: { id: "Ngobrol dulu", en: "We talk" },
    duration: { id: "30 menit, gratis", en: "30 minutes, free" },
    description: {
      id: "Kamu cerita masalah dan targetnya. Kalau ternyata ada cara yang lebih murah, aku bilang.",
      en: "You tell me the problem and the goal. If there's a cheaper way to solve it, I'll say so.",
    },
  },
  {
    title: { id: "Penawaran tertulis", en: "Written quote" },
    duration: { id: "1–2 hari", en: "1–2 days" },
    description: {
      id: "Isi pekerjaan, harga pasti, dan jadwal dalam satu dokumen. Kalau kamu setuju, mulai dengan DP 50%, atau 40% untuk proyek di atas Rp20 juta.",
      en: "Scope, a fixed price and a schedule in one document. A 50% deposit gets us started, or 40% for projects above Rp20 million.",
    },
  },
  {
    title: { id: "Draf pertama", en: "First draft" },
    duration: { id: "Minggu pertama", en: "Week one" },
    description: {
      id: "Kamu lihat bentuk awalnya sejak dini, jadi arahnya bisa dikoreksi sebelum terlanjur jauh.",
      en: "You see an early version, so we can change direction while it's still easy.",
    },
  },
  {
    title: { id: "Dibangun bertahap", en: "Built in steps" },
    duration: { id: "Sesuai jadwal", en: "On schedule" },
    description: {
      id: "Ada kabar tiap minggu dan tautan yang bisa kamu coba sendiri. Revisi dua putaran sudah termasuk.",
      en: "Weekly updates and a link you can try yourself. Two rounds of revisions are included.",
    },
  },
  {
    title: { id: "Rilis dan serah terima", en: "Launch and handover" },
    duration: { id: "30 hari garansi bug", en: "30-day bug warranty" },
    description: {
      id: "Semua kode, desain, dan akun jadi milikmu. Kalau ada bug dalam 30 hari, perbaikannya gratis.",
      en: "The code, design and accounts are yours. Bugs found within 30 days are fixed for free.",
    },
  },
];
