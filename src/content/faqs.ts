import type { Localized } from "@/i18n";

export interface Faq {
  question: Localized;
  answer: Localized;
}

export const faqs: Faq[] = [
  {
    question: {
      id: "Aku tidak paham teknis. Apa tetap bisa?",
      en: "I'm not technical. Is that a problem?",
    },
    answer: {
      id: "Bisa banget. Cukup ceritakan apa yang bikin repot atau apa yang ingin dicapai. Urusan teknis aku jelaskan pakai bahasa sehari-hari, termasuk pilihan dan risikonya.",
      en: "Not at all. Just tell me what's slowing you down or what you'd like to achieve. I'll explain the technical side in plain language, including the options and the risks.",
    },
  },
  {
    question: {
      id: "Kenapa harganya berupa rentang?",
      en: "Why are the prices ranges?",
    },
    answer: {
      id: "Karena dua proyek dengan nama yang sama bisa punya isi yang jauh berbeda. Rentang di sini memberi gambaran awal. Setelah ngobrol, kamu dapat satu angka pasti secara tertulis.",
      en: "Two projects with the same name can involve very different amounts of work. The range gives you a starting point. After we talk, you get one fixed number in writing.",
    },
  },
  {
    question: {
      id: "Bagaimana cara bayarnya?",
      en: "How do payments work?",
    },
    answer: {
      id: "Sampai Rp20 juta, DP 50% di awal dan sisanya saat selesai. Di atas itu dibagi tiga: 40% di awal, 30% di tengah, dan 30% saat selesai. Tanggal tiap tahap tertulis di penawaran.",
      en: "Up to Rp20 million, it's a 50% deposit and the rest on completion. Above that, it's split in three: 40% up front, 30% midway and 30% on completion. The quote sets out when each payment is due.",
    },
  },
  {
    question: {
      id: "Bagaimana kalau revisinya lebih dari dua putaran?",
      en: "What if I need more than two rounds of revisions?",
    },
    answer: {
      id: "Bisa. Revisi tambahan dihitung terpisah. Aku kasih tahu biayanya dulu, dan baru kukerjakan setelah kamu setuju.",
      en: "That's fine. Extra rounds are charged separately. I'll tell you the cost first and only start once you agree.",
    },
  },
  {
    question: {
      id: "Ada biaya lain di luar harga pembuatan?",
      en: "Are there costs beyond the build?",
    },
    answer: {
      id: "Biasanya domain dan hosting, yang dibayar langsung ke penyedianya. Di toko online, potongan dari penyedia pembayaran ditanggung pemilik toko. Untuk AI, ada biaya pemakaian API yang tergantung jumlah percakapan. Semua perkiraannya aku tulis di penawaran sejak awal.",
      en: "Usually a domain and hosting, paid directly to the provider. For online stores, the payment provider's fees are covered by the store owner. AI projects also have API usage costs that depend on volume. I estimate all of these in the quote.",
    },
  },
  {
    question: {
      id: "Setelah selesai, siapa pemilik kodenya?",
      en: "Who owns the code when it's done?",
    },
    answer: {
      id: "Kamu. Setelah pelunasan, semua kode, berkas desain, dan akses diserahkan. Kodenya ditulis rapi supaya developer lain juga bisa melanjutkan.",
      en: "You do. After the final payment, I hand over all code, design files and access. It's written so another developer can take over if you ever need one.",
    },
  },
  {
    question: {
      id: "Bisa kerja sama dari luar kota atau luar negeri?",
      en: "Can we work together from another city or country?",
    },
    answer: {
      id: "Bisa. Aku tinggal di Mataram dan terbiasa kerja jarak jauh lewat WhatsApp, email, dan panggilan video, dalam bahasa Indonesia maupun Inggris.",
      en: "Yes. I'm based in Mataram, Indonesia (UTC+8) and work remotely over email, WhatsApp and video calls, in English or Indonesian.",
    },
  },
  {
    question: {
      id: "Websiteku sudah ada. Bisa diperbaiki saja?",
      en: "I already have a website. Can you just improve it?",
    },
    answer: {
      id: "Bisa. Kirim alamat websitenya dan ceritakan apa yang mengganggu. Aku cek dulu, lalu bilang apakah lebih masuk akal diperbaiki atau dibuat ulang.",
      en: "Yes. Send me the address and tell me what bothers you. I'll take a look and tell you whether fixing or rebuilding makes more sense.",
    },
  },
];
