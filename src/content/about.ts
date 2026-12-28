import type { ServiceGroup } from "@/content/services";
import type { Localized } from "@/i18n";

export const biography: { story: Localized; values: Localized } = {
  story: {
    id: "Aku Ian. Kebanyakan proyekku berawal dari orang-orang yang terjebak spreadsheet dan kerja manual, lalu berakhir jadi website, dashboard, atau model yang benar-benar mereka andalkan. Aku pernah bekerja dengan universitas, SMK, UMKM, sampai komunitas desa wisata.",
    en: "I'm Ian. Most of my projects start with people stuck on spreadsheets and manual work, and end with a website, dashboard or model they actually rely on. I've worked with a university, a vocational school, small businesses and a village tourism community.",
  },
  values: {
    id: "Yang paling kuperhatikan justru bagian yang jarang terlihat: data yang bersih, angka yang jujur, dan kode yang gampang dilanjutkan orang lain.",
    en: "I care about the parts nobody sees at first glance: clean data, honest numbers, and code that's easy to pick up later.",
  },
};

export interface Experience {
  period: Localized;
  role: Localized;
  place: Localized;
}

export const experiences: Experience[] = [
  {
    period: { id: "Apr 2026 – sekarang", en: "Apr 2026 – now" },
    role: { id: "Data Analyst", en: "Data Analyst" },
    place: {
      id: "Summit Institute for Development, riset kesehatan masyarakat",
      en: "Summit Institute for Development, public health research",
    },
  },
  {
    period: { id: "Mar 2025 – sekarang", en: "Mar 2025 – now" },
    role: { id: "Freelancer full-stack", en: "Full-stack freelancer" },
    place: {
      id: "Website, dashboard, machine learning, dan AI",
      en: "Websites, dashboards, machine learning and AI",
    },
  },
];

export const toolGroups: { id: ServiceGroup["id"]; name: Localized; tools: string }[] = [
  {
    id: "web",
    name: { id: "Website", en: "Web" },
    tools: "HTML, CSS, JavaScript, Tailwind CSS, Flask, FastAPI",
  },
  {
    id: "data",
    name: { id: "Data", en: "Data" },
    tools: "Python, Pandas, SQL, Plotly, Chart.js",
  },
  {
    id: "ai",
    name: { id: "Machine learning dan AI", en: "Machine learning and AI" },
    tools: "Scikit-learn, XGBoost, LangChain, ChromaDB, Gemini API",
  },
];
