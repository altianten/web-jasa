import type { Localized } from "@/i18n";
import type { PriceRange } from "@/lib/currency";
import type { WeekRange } from "@/lib/estimate";

/**
 * Sumber tunggal semua harga. Daftar layanan dan kalkulator biaya membaca data ini,
 * jadi cukup ubah angkanya di sini. Harga dalam rupiah penuh.
 */
export interface ServiceSize {
  id: string;
  name: Localized;
  description: Localized;
  price: PriceRange;
  weeks: WeekRange;
}

export interface ServiceExtra {
  id: string;
  name: Localized;
  price: PriceRange;
}

export interface Service {
  id: string;
  name: Localized;
  summary: Localized;
  includes: Localized<string[]>;
  sizes: [ServiceSize, ServiceSize, ServiceSize];
  extras: ServiceExtra[];
}

export interface ServiceGroup {
  id: "web" | "design" | "data" | "ai";
  name: Localized;
  description: Localized;
  services: Service[];
}

const bilingual: ServiceExtra = {
  id: "bilingual",
  name: { id: "Dua bahasa", en: "Second language" },
  price: { min: 750_000, max: 1_500_000 },
};

const copywriting: ServiceExtra = {
  id: "copywriting",
  name: { id: "Penulisan isi website", en: "Copywriting" },
  price: { min: 500_000, max: 1_500_000 },
};

const whatsappConnection: ServiceExtra = {
  id: "whatsapp",
  name: { id: "Sambungan ke WhatsApp", en: "WhatsApp connection" },
  price: { min: 2_000_000, max: 5_000_000 },
};

const teamTraining: ServiceExtra = {
  id: "training",
  name: { id: "Pelatihan untuk tim", en: "Team training" },
  price: { min: 500_000, max: 1_000_000 },
};

const scheduledReport: ServiceExtra = {
  id: "scheduled-report",
  name: {
    id: "Laporan otomatis tiap bulan (sekali bayar)",
    en: "Automatic monthly report (one-time fee)",
  },
  price: { min: 1_000_000, max: 2_500_000 },
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "web",
    name: { id: "Website", en: "Websites" },
    description: {
      id: "Dari satu halaman promosi sampai sistem yang dipakai timmu setiap hari.",
      en: "From a single promo page to the system your team works in every day.",
    },
    services: [
      {
        id: "business-website",
        name: { id: "Website bisnis", en: "Business website" },
        summary: {
          id: "Landing page, company profile, portofolio, atau website komunitas.",
          en: "Landing pages, company profiles, portfolios and community sites.",
        },
        includes: {
          id: [
            "Desain khusus, bukan template",
            "Nyaman dibuka di HP dan laptop",
            "Dasar SEO supaya mudah ditemukan di Google",
            "Bantuan pasang domain dan hosting",
          ],
          en: [
            "Custom design, not a template",
            "Comfortable on phones and laptops",
            "SEO basics so Google can find you",
            "Help setting up your domain and hosting",
          ],
        },
        sizes: [
          {
            id: "landing",
            name: { id: "Satu halaman", en: "One page" },
            description: {
              id: "Landing page untuk produk, acara, atau profil pribadi.",
              en: "A landing page for a product, event or personal profile.",
            },
            price: { min: 2_000_000, max: 4_500_000 },
            weeks: { min: 1, max: 2 },
          },
          {
            id: "company",
            name: { id: "4–8 halaman", en: "4–8 pages" },
            description: {
              id: "Company profile lengkap dengan layanan, galeri, dan kontak.",
              en: "A full company profile with services, gallery and contact.",
            },
            price: { min: 4_500_000, max: 9_000_000 },
            weeks: { min: 2, max: 4 },
          },
          {
            id: "editable",
            name: { id: "Bisa diisi sendiri", en: "Self-managed" },
            description: {
              id: "Ada halaman admin untuk mengubah isi, blog, atau katalog.",
              en: "With an admin area to update pages, a blog or a catalogue.",
            },
            price: { min: 8_000_000, max: 15_000_000 },
            weeks: { min: 3, max: 6 },
          },
        ],
        extras: [bilingual, copywriting],
      },
      {
        id: "online-store",
        name: { id: "Toko online", en: "Online store" },
        summary: {
          id: "Katalog, keranjang, pembayaran, dan ongkir di website milikmu sendiri.",
          en: "Catalogue, cart, payments and shipping on a site you own.",
        },
        includes: {
          id: [
            "Halaman admin untuk produk dan pesanan",
            "Alur beli yang singkat di HP",
            "Panduan singkat cara mengelola toko",
            "Dasar SEO untuk halaman produk",
          ],
          en: [
            "Admin area for products and orders",
            "A short checkout on mobile",
            "A short guide to running the store",
            "SEO basics for product pages",
          ],
        },
        sizes: [
          {
            id: "catalogue",
            name: { id: "Katalog", en: "Catalogue" },
            description: {
              id: "Pembeli memilih produk, lalu memesan lewat WhatsApp.",
              en: "Customers pick products, then order through WhatsApp.",
            },
            price: { min: 5_000_000, max: 9_000_000 },
            weeks: { min: 2, max: 4 },
          },
          {
            id: "checkout",
            name: { id: "Bayar di website", en: "On-site checkout" },
            description: {
              id: "Pembayaran otomatis dan hitung ongkir langsung.",
              en: "Automatic payments and live shipping costs.",
            },
            price: { min: 12_000_000, max: 25_000_000 },
            weeks: { min: 5, max: 8 },
          },
          {
            id: "integrated",
            name: { id: "Terhubung sistem lain", en: "Connected" },
            description: {
              id: "Stok, kasir, atau gudang ikut tersinkron.",
              en: "Stock, point of sale or warehouse stay in sync.",
            },
            price: { min: 25_000_000, max: 40_000_000 },
            weeks: { min: 8, max: 12 },
          },
        ],
        extras: [bilingual, copywriting, teamTraining],
      },
      {
        id: "web-app",
        name: { id: "Aplikasi web", en: "Web app" },
        summary: {
          id: "Sistem internal, booking, pendataan, atau portal pelanggan.",
          en: "Internal tools, booking, record keeping and customer portals.",
        },
        includes: {
          id: [
            "Login dan hak akses pengguna",
            "Database dengan backup",
            "Dokumentasi dan serah terima kode",
            "Uji coba bersama tim sebelum rilis",
          ],
          en: [
            "Logins and user permissions",
            "A database with backups",
            "Documentation and code handover",
            "A trial run with your team before launch",
          ],
        },
        sizes: [
          {
            id: "focused",
            name: { id: "Satu alur kerja", en: "One workflow" },
            description: {
              id: "Misalnya pendaftaran, booking, atau pencatatan stok.",
              en: "Sign-ups, bookings or stock records, for example.",
            },
            price: { min: 10_000_000, max: 20_000_000 },
            weeks: { min: 4, max: 6 },
          },
          {
            id: "team",
            name: { id: "Untuk satu tim", en: "For a whole team" },
            description: {
              id: "Beberapa modul, peran pengguna, dan laporan.",
              en: "Several modules, user roles and reports.",
            },
            price: { min: 20_000_000, max: 40_000_000 },
            weeks: { min: 6, max: 10 },
          },
          {
            id: "platform",
            name: { id: "Platform", en: "Platform" },
            description: {
              id: "Banyak pengguna, integrasi, dan dikerjakan bertahap.",
              en: "Many users, integrations, delivered in stages.",
            },
            price: { min: 40_000_000, max: 75_000_000 },
            weeks: { min: 10, max: 16 },
          },
        ],
        extras: [bilingual, teamTraining, scheduledReport],
      },
    ],
  },
  {
    id: "design",
    name: { id: "Desain", en: "Design" },
    description: {
      id: "Tampilan yang jelas dulu, baru kode. Bisa dipesan terpisah.",
      en: "Get the interface right before the code. Available on its own.",
    },
    services: [
      {
        id: "web-design",
        name: { id: "Desain web dan UI", en: "Web and UI design" },
        summary: {
          id: "Desain di Figma yang siap diteruskan developer mana pun.",
          en: "Figma designs any developer can pick up and build.",
        },
        includes: {
          id: [
            "Wireframe sebelum desain akhir",
            "Versi HP dan desktop",
            "Berkas Figma jadi milikmu",
            "Panduan warna, huruf, dan jarak",
          ],
          en: [
            "Wireframes before final design",
            "Mobile and desktop versions",
            "The Figma file is yours",
            "Colour, type and spacing guide",
          ],
        },
        sizes: [
          {
            id: "single",
            name: { id: "Satu halaman", en: "One page" },
            description: {
              id: "Landing page atau perombakan halaman utama.",
              en: "A landing page or a homepage redesign.",
            },
            price: { min: 1_000_000, max: 2_500_000 },
            weeks: { min: 1, max: 1 },
          },
          {
            id: "multi",
            name: { id: "5–10 layar", en: "5–10 screens" },
            description: {
              id: "Website lengkap atau alur utama sebuah aplikasi.",
              en: "A full website or the main flow of an app.",
            },
            price: { min: 2_500_000, max: 6_000_000 },
            weeks: { min: 2, max: 3 },
          },
          {
            id: "system",
            name: { id: "Design system", en: "Design system" },
            description: {
              id: "Kumpulan komponen untuk produk yang terus berkembang.",
              en: "A component library for a product that keeps growing.",
            },
            price: { min: 7_000_000, max: 15_000_000 },
            weeks: { min: 3, max: 6 },
          },
        ],
        extras: [
          {
            id: "prototype",
            name: { id: "Prototipe interaktif", en: "Interactive prototype" },
            price: { min: 500_000, max: 1_500_000 },
          },
          copywriting,
        ],
      },
    ],
  },
  {
    id: "data",
    name: { id: "Data", en: "Data" },
    description: {
      id: "Ubah spreadsheet yang menumpuk jadi angka yang bisa dipakai memutuskan.",
      en: "Turn piles of spreadsheets into numbers you can decide with.",
    },
    services: [
      {
        id: "data-analysis",
        name: { id: "Analisis data", en: "Data analysis" },
        summary: {
          id: "Data dibersihkan, dicari polanya, lalu dijelaskan dengan bahasa biasa.",
          en: "Your data cleaned, explored and explained in plain language.",
        },
        includes: {
          id: [
            "Pembersihan data",
            "Grafik dan temuan utama",
            "Rekomendasi yang bisa langsung dicoba",
            "Kode atau notebook yang bisa dijalankan ulang",
          ],
          en: [
            "Data cleaning",
            "Charts and key findings",
            "Recommendations you can act on",
            "Code or notebooks you can rerun",
          ],
        },
        sizes: [
          {
            id: "quick",
            name: { id: "Analisis singkat", en: "Quick look" },
            description: {
              id: "Satu berkas data dengan pertanyaan yang jelas.",
              en: "One dataset with a clear question.",
            },
            price: { min: 500_000, max: 1_500_000 },
            weeks: { min: 1, max: 1 },
          },
          {
            id: "full",
            name: { id: "Analisis lengkap", en: "Full analysis" },
            description: {
              id: "Beberapa sumber data, laporan, dan presentasi hasil.",
              en: "Several sources, a report and a walkthrough.",
            },
            price: { min: 2_000_000, max: 5_000_000 },
            weeks: { min: 1, max: 3 },
          },
          {
            id: "repeatable",
            name: { id: "Analisis rutin", en: "Repeatable analysis" },
            description: {
              id: "Prosesnya diotomatiskan supaya bisa diulang kapan saja.",
              en: "Automated so you can run it again any time.",
            },
            price: { min: 5_000_000, max: 10_000_000 },
            weeks: { min: 3, max: 5 },
          },
        ],
        extras: [scheduledReport, teamTraining],
      },
      {
        id: "dashboard",
        name: { id: "Dashboard", en: "Dashboard" },
        summary: {
          id: "Penjualan, operasional, atau performa tim dalam satu layar.",
          en: "Sales, operations or team performance on one screen.",
        },
        includes: {
          id: [
            "Penentuan angka yang benar-benar perlu dipantau",
            "Filter sesuai cara kerjamu",
            "Data diperbarui otomatis",
            "Nyaman dibuka di HP",
          ],
          en: [
            "Help choosing the numbers that matter",
            "Filters that match how you work",
            "Data that updates itself",
            "Comfortable on mobile",
          ],
        },
        sizes: [
          {
            id: "single-source",
            name: { id: "Satu sumber data", en: "One data source" },
            description: {
              id: "Looker Studio atau Power BI dari Excel atau Google Sheets.",
              en: "Looker Studio or Power BI from Excel or Google Sheets.",
            },
            price: { min: 1_500_000, max: 3_500_000 },
            weeks: { min: 1, max: 2 },
          },
          {
            id: "multi-source",
            name: { id: "Banyak sumber data", en: "Several sources" },
            description: {
              id: "Data dari beberapa sistem digabung dan dirapikan.",
              en: "Data from several systems, joined and tidied.",
            },
            price: { min: 4_000_000, max: 8_000_000 },
            weeks: { min: 2, max: 4 },
          },
          {
            id: "custom",
            name: { id: "Dashboard khusus", en: "Custom-built" },
            description: {
              id: "Aplikasi web sendiri dengan login dan laporan PDF.",
              en: "Your own web app with logins and PDF reports.",
            },
            price: { min: 8_000_000, max: 20_000_000 },
            weeks: { min: 3, max: 7 },
          },
        ],
        extras: [scheduledReport, teamTraining],
      },
      {
        id: "machine-learning",
        name: { id: "Machine learning", en: "Machine learning" },
        summary: {
          id: "Prediksi penjualan, risiko, atau perilaku pelanggan dari data lama.",
          en: "Predict sales, risk or customer behaviour from past data.",
        },
        includes: {
          id: [
            "Cek kelayakan data sebelum mulai",
            "Perbandingan beberapa model",
            "Penjelasan akurasi dan batasannya",
            "Panduan melatih ulang model",
          ],
          en: [
            "A data check before we commit",
            "Several models compared",
            "Accuracy and limits explained",
            "A guide to retraining the model",
          ],
        },
        sizes: [
          {
            id: "trial",
            name: { id: "Uji kelayakan", en: "Feasibility test" },
            description: {
              id: "Model awal untuk melihat apakah datamu cukup kuat.",
              en: "A first model to see if your data is strong enough.",
            },
            price: { min: 3_000_000, max: 6_000_000 },
            weeks: { min: 1, max: 3 },
          },
          {
            id: "with-dashboard",
            name: { id: "Model dan dashboard", en: "Model and dashboard" },
            description: {
              id: "Hasil prediksi tampil di layar yang mudah dibaca tim.",
              en: "Predictions on a screen your team can read.",
            },
            price: { min: 7_000_000, max: 15_000_000 },
            weeks: { min: 3, max: 6 },
          },
          {
            id: "production",
            name: { id: "Berjalan otomatis", en: "In production" },
            description: {
              id: "Tersambung ke sistemmu, dipantau, dan dilatih ulang.",
              en: "Connected to your systems, monitored and retrained.",
            },
            price: { min: 15_000_000, max: 30_000_000 },
            weeks: { min: 6, max: 10 },
          },
        ],
        extras: [scheduledReport, teamTraining],
      },
    ],
  },
  {
    id: "ai",
    name: { id: "AI dan otomasi", en: "AI and automation" },
    description: {
      id: "Serahkan pekerjaan yang berulang, sisakan waktu untuk yang penting.",
      en: "Hand off the repetitive work and keep time for what matters.",
    },
    services: [
      {
        id: "ai-assistant",
        name: { id: "Chatbot dan agen AI", en: "AI chatbot and agent" },
        summary: {
          id: "Menjawab pelanggan atau tim berdasarkan dokumen dan data milikmu.",
          en: "Answers customers or staff from your own documents and data.",
        },
        includes: {
          id: [
            "Jawaban dibatasi pada sumber milikmu",
            "Uji jawaban sebelum dipakai umum",
            "Bisa diteruskan ke admin manusia",
            "Perkiraan biaya bulanan API sejak awal",
          ],
          en: [
            "Answers limited to your own sources",
            "Answers tested before going public",
            "Handover to a human when needed",
            "Monthly API costs estimated up front",
          ],
        },
        sizes: [
          {
            id: "faq",
            name: { id: "Tanya jawab", en: "FAQ bot" },
            description: {
              id: "Menjawab pertanyaan umum di website.",
              en: "Answers common questions on your website.",
            },
            price: { min: 4_000_000, max: 8_000_000 },
            weeks: { min: 2, max: 3 },
          },
          {
            id: "documents",
            name: { id: "Paham dokumen", en: "Reads documents" },
            description: {
              id: "Mencari jawaban dari PDF, SOP, atau basis pengetahuan (RAG).",
              en: "Finds answers in PDFs, SOPs or a knowledge base (RAG).",
            },
            price: { min: 10_000_000, max: 25_000_000 },
            weeks: { min: 4, max: 7 },
          },
          {
            id: "agent",
            name: { id: "Agen terhubung", en: "Connected agent" },
            description: {
              id: "Bisa mengambil data dan menjalankan tugas di sistemmu.",
              en: "Can fetch data and carry out tasks in your systems.",
            },
            price: { min: 25_000_000, max: 50_000_000 },
            weeks: { min: 7, max: 12 },
          },
        ],
        extras: [whatsappConnection, teamTraining],
      },
      {
        id: "automation",
        name: { id: "Otomasi dan integrasi", en: "Automation and integration" },
        summary: {
          id: "Menyambungkan aplikasi yang sudah kamu pakai supaya data berpindah sendiri.",
          en: "Connect the apps you already use so data moves on its own.",
        },
        includes: {
          id: [
            "Pemetaan alur kerja yang sekarang",
            "Notifikasi kalau ada yang gagal",
            "Catatan setiap proses",
            "Panduan pemakaian",
          ],
          en: [
            "A map of your current workflow",
            "Alerts when something fails",
            "A log of every run",
            "A usage guide",
          ],
        },
        sizes: [
          {
            id: "simple",
            name: { id: "Satu alur", en: "One flow" },
            description: {
              id: "Misalnya formulir masuk ke Sheets lalu kirim email.",
              en: "A form that lands in Sheets and sends an email, say.",
            },
            price: { min: 1_000_000, max: 3_000_000 },
            weeks: { min: 1, max: 1 },
          },
          {
            id: "several",
            name: { id: "Beberapa alur", en: "Several flows" },
            description: {
              id: "Tiga sampai lima alur yang saling terhubung.",
              en: "Three to five flows that work together.",
            },
            price: { min: 3_000_000, max: 8_000_000 },
            weeks: { min: 2, max: 4 },
          },
          {
            id: "api",
            name: { id: "API khusus", en: "Custom API" },
            description: {
              id: "Penghubung khusus antara dua sistem atau lebih.",
              en: "A dedicated bridge between two or more systems.",
            },
            price: { min: 8_000_000, max: 18_000_000 },
            weeks: { min: 3, max: 6 },
          },
        ],
        extras: [whatsappConnection, teamTraining],
      },
    ],
  },
];

export const services: Service[] = serviceGroups.flatMap((group) => group.services);

/** Perawatan ditagih per bulan, jadi tidak ikut dihitung di kalkulator. */
export const maintenancePrice: PriceRange = { min: 300_000, max: 1_500_000 };
