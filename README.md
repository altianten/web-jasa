# Website jasa Ian

Website dua bahasa (Indonesia dan Inggris) untuk jasa website, desain, data, dan AI.
Dibuat dengan [Astro](https://astro.build) dan TypeScript, tanpa framework UI.

## Menjalankan

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # cek tipe, lalu hasil jadi di folder dist/
npm run preview  # melihat hasil build
```

## Menerbitkan

Website terbit sendiri ke GitHub Pages setiap ada perubahan di branch `main`, lewat
`.github/workflows/deploy.yml`. Cukup sekali di awal: buka Settings > Pages di repository, lalu
pilih Source "GitHub Actions". Alamat website mengikuti nama repository secara otomatis.

## Mau mengubah apa?

| Yang diubah                     | Berkasnya                                                  |
| ------------------------------- | ---------------------------------------------------------- |
| Kontak, tautan, jam kerja       | `src/config/site.ts`                                       |
| Harga dan layanan               | `src/content/services.ts` (kalkulator ikut menyesuaikan)   |
| Proyek                          | `src/content/projects.ts`, gambar di `src/assets/projects` |
| Testimoni (tampil kalau terisi) | `src/content/testimonials.ts`                              |
| Proses, tanya jawab, tentang    | `src/content/process.ts`, `faqs.ts`, `about.ts`            |
| Susunan bagian per halaman      | `src/pages/[...locale]/`                                   |
| Teks tombol dan judul bagian    | `src/i18n/id.ts` dan `src/i18n/en.ts`                      |
| Warna, huruf, jarak             | `src/styles/tokens.css`                                    |

## Susunan folder

```
src/
  config/      data pemilik website
  content/     isi website, selalu berpasangan { id, en }
  i18n/        teks antarmuka dan pengaturan bahasa
  lib/         fungsi murni: format harga, perhitungan, tautan
  components/  komponen, termasuk sections/ untuk tiap bagian halaman
              Landscape.astro = pemandangan di ujung halaman (warnanya: --scene-* di tokens.css)
              Workspace.astro = meja kerja di halaman Tentang (jam dan langitnya ikut waktu Lombok)
              ProjectFilter.astro = filter di halaman Proyek (bidang tiap proyek: `fields` di content/projects.ts)
  scripts/     interaksi di browser
  styles/      token desain, gaya dasar, animasi
  pages/       alamat halaman ("/" Indonesia, "/en/" Inggris)
```

Kalau ada terjemahan yang terlewat, `npm run build` akan gagal dan menunjukkan letaknya.
