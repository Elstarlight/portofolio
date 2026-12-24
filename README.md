# Portofolio Maximillian Mikhael Prabowo — Astro + Sanity

Website portofolio statis yang ringan: **Astro** untuk tampilan, **Sanity** sebagai panel
edit konten di web. Setelah terhubung, kamu bisa tambah/edit proyek, skill, sertifikat,
timeline, dan kontak dari panel — tanpa menyentuh kode lagi.

> **Penting:** website ini langsung bisa di-build dan dilihat **tanpa akun Sanity**,
> karena ada data lokal lengkap di `src/data/fallback.ts`. Sanity baru diperlukan saat
> kamu mau mengedit konten lewat panel.

---

## 1. Prasyarat

- **Node.js 22.23.4 atau lebih baru** (disarankan versi LTS terbaru, misalnya 24.x).
  Unduh dari https://nodejs.org lalu install seperti biasa.
- Cek di PowerShell / CMD:

```powershell
node -v
npm -v
```

## 2. Jalankan di komputer (Windows)

Ekstrak ZIP, lalu buka PowerShell di folder project:

```powershell
cd C:\path\ke\portofolio-astro-sanity
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:4321).
Ubah file apa pun, halaman otomatis refresh.

Perintah lain:

```powershell
npm run build     # membuat versi final di folder dist/
npm run preview   # melihat hasil build secara lokal
npm run check     # cek error TypeScript
```

## 3. Membuat project Sanity (panel edit konten)

1. Buka https://www.sanity.io dan daftar / login (gratis, bisa pakai akun Google/GitHub).
2. Di dashboard, klik **Create new project**.
   - Nama: `Portofolio Maximillian`
   - Dataset: biarkan `production`
   - Visibility: **Public** (supaya website bisa membaca konten tanpa token)
3. Setelah project jadi, catat **Project ID**-nya (di halaman project, bagian
   *Project ID* / *API*). Bentuknya seperti `ab12cd34`.
4. Di folder project ini, salin `.env.example` menjadi `.env`, lalu isi:

```ini
PUBLIC_SANITY_PROJECT_ID=ab12cd34
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2025-02-19
```

5. Salin juga `studio/.env.example` menjadi `studio/.env`, lalu isi:

```ini
SANITY_STUDIO_PROJECT_ID=ab12cd34
SANITY_STUDIO_DATASET=production
```

> Project ID **bukan secret** — aman ada di `.env` lokal dan di pengaturan hosting.
> Jangan pernah menaruh token/API key Sanity di project ini; website hanya membaca
> dataset publik, jadi tidak butuh token sama sekali.

## 4. Menjalankan panel Sanity Studio

Di komputer sendiri:

```powershell
npm run studio:dev
```

Buka http://localhost:3333 lalu login dengan akun Sanity kamu.

Supaya panel bisa dibuka dari mana saja lewat web, deploy Studio-nya sekali:

```powershell
npm run studio:deploy
```

Perintah ini akan menanyakan nama host, misalnya `portofolio-maximillian`.
Setelah selesai, panelmu hidup di `https://portofolio-maximillian.sanity.studio`
dan bisa kamu buka dari browser mana pun untuk edit konten.

## 5. Mengisi data awal di panel

Isi dengan urutan ini supaya website langsung lengkap (semua teks awalnya sudah ada
di `src/data/fallback.ts` — tinggal salin dari sana):

1. **Pengaturan Situs & Profil** — nama, headline, teks peran berputar, tagline,
   tentang, domisili, pendidikan, badge status, email, foto profil.
2. **Proyek** — buat 8 proyek. Untuk tiap proyek: judul, klik **Generate** pada slug,
   kategori, centang *Karya unggulan* untuk Katho dan Blightfall-Z, urutan tampil,
   ringkasan, empat bagian case study (masalah → peran → proses → hasil),
   teknologi, link bila ada, dan gambar cover.
3. **Grup Skill** — 5 grup sesuai data lokal.
4. **Sertifikat** — 4 sertifikat, upload gambarnya sekalian.
5. **Timeline Perjalanan** — momen dari yang paling lama ke paling baru.
6. **Link Sosial / Kontak** — GitHub, LinkedIn, Instagram, itch.io, WhatsApp.

Setiap selesai mengedit, klik **Publish**. Bagian yang belum kamu isi di panel
otomatis tetap memakai data lokal, jadi tidak akan ada halaman kosong.

### Cara menambah proyek baru nanti

Buka panel Studio → **Proyek** → tombol **+** (Create) → isi judul, generate slug,
kategori, ringkasan, case study, teknologi, cover → **Publish**.
Halaman detail `/proyek/<slug>/` dibuat otomatis saat website di-build ulang
(lihat webhook di bawah supaya build ulang terjadi sendiri).

## 6. Deploy website ke Cloudflare Pages

1. Push folder project ini ke GitHub (repo baru, misalnya `portofolio`).
   File `.env` tidak ikut ter-push karena sudah ada di `.gitignore` — itu memang disengaja.
2. Buka https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, pilih repo kamu.
3. Isi pengaturan build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Di **Settings → Environment variables** (Production), tambahkan:
   - `PUBLIC_SANITY_PROJECT_ID` = project ID Sanity kamu
   - `PUBLIC_SANITY_DATASET` = `production`
   - `PUBLIC_SANITY_API_VERSION` = `2025-02-19`
5. Klik **Save and Deploy**. Website tayang di alamat `*.pages.dev`.

### Webhook: publish di panel → website otomatis update

Supaya setiap klik **Publish** di Sanity website langsung ter-build ulang:

1. Di Cloudflare Pages: **Settings → Builds & deployments → Deploy hooks** →
   **Add deploy hook**, beri nama `Sanity publish`, salin URL-nya.
2. Di https://www.sanity.io/manage → project kamu → **API → Webhooks** →
   **Create webhook**:
   - URL: tempel URL deploy hook dari Cloudflare
   - Dataset: `production`
   - Trigger on: **Create, Update, Delete**
   - Filter (opsional): kosongkan saja
3. Simpan. Sekarang alurnya: edit di panel → Publish → Cloudflare build ulang →
   website terupdate dalam waktu sekitar semenit.

### Domain sendiri

- Beli domain di registrar mana pun, lalu di Cloudflare Pages buka
  **Custom domains → Set up a custom domain** dan ikuti petunjuk DNS-nya.
- Setelah domain aktif, ubah nilai `site` di `astro.config.mjs` menjadi domain barumu
  (dipakai untuk URL canonical dan Open Graph), lalu deploy ulang.

## 7. Catatan yang perlu kamu cek sendiri

- **Label Codeavour 5.0 tidak konsisten di portofolio lama.** Kartu proyek lama
  menulis “10 besar finalis nasional”, sedangkan gambar sertifikatnya menunjukkan
  *Top 30 Selected Teams Finalist* babak regional bertanggal 25 Februari 2024
  (kartu sertifikat berlabel 2023). Di project ini ditulis netral **“finalis
  Codeavour 5.0”**. Cek mana yang benar, lalu perbaiki teksnya di panel
  (proyek *Solusi AI untuk Tantangan UN SDGs* dan sertifikat Codeavour).
- **Screenshot asli.** Cover Katho dan Blightfall-Z (dan proyek lain) masih ilustrasi
  generatif. Upload screenshot aslinya lewat field *Gambar cover* di panel.
  Foto profil saat ini masih merujuk file di portofolio lama; upload foto ke panel
  supaya mandiri.
- **Izin menampilkan Katho.** Katho adalah proyek perusahaan tempatmu PKL.
  Pastikan dulu ke PT Afresto Sistem Indonesia / atasanmu bahwa menampilkan Katho
  (termasuk screenshot dan detail fiturnya) di portofolio publik itu boleh,
  sebelum website ini disebar.
- **Status & kontak.** Status saat ini ditulis “PKL di PT Afresto Sistem Indonesia”
  dan “Terbuka untuk kolaborasi”. Link WhatsApp diambil dari portofolio lama;
  hapus dari panel bila tidak mau ditampilkan lagi. Perbarui status setelah PKL selesai.
- **CV.** Belum ada tombol unduh CV. Bila sudah punya CV terbaru, tambahkan sebagai
  link sosial bernama “CV” atau minta dibantu menambahkannya ke hero.

## 8. Struktur project

```
portofolio-astro-sanity/
├─ src/
│  ├─ components/     # kartu proyek + cover generatif
│  ├─ data/fallback.ts  # data lokal lengkap (dipakai sebelum Sanity terhubung)
│  ├─ layouts/        # layout dasar: header, footer, tema, animasi global
│  ├─ lib/
│  │  ├─ sanity.ts    # ambil data dari Sanity (atau fallback) + query GROQ
│  │  └─ types.ts     # tipe data bersama
│  ├─ pages/
│  │  ├─ index.astro          # beranda satu halaman
│  │  ├─ proyek/[slug].astro  # detail case study tiap proyek
│  │  └─ 404.astro
│  └─ styles/global.css
├─ studio/
│  ├─ sanity.config.ts        # konfigurasi panel Sanity Studio
│  └─ schemaTypes/            # 6 tipe konten: profil, proyek, skill,
│                             # sertifikat, timeline, link sosial
├─ public/favicon.svg
├─ .env.example               # salin ke .env
└─ astro.config.mjs
```

## 9. Kalau ada masalah

- **`npm run dev` error soal versi Node** → update Node.js ke 22.23.4+ / 24.x.
- **Panel Studio kosong / error project ID** → cek `studio/.env` sudah terisi
  `SANITY_STUDIO_PROJECT_ID` yang benar, lalu jalankan ulang `npm run studio:dev`.
- **Website masih menampilkan data lama setelah Publish** → tunggu build Cloudflare
  selesai, atau jalankan `npm run build` ulang di lokal. Pastikan webhook di langkah 6
  sudah dibuat dan environment variable di Cloudflare sudah terisi.
- **Konten panel tidak muncul sama sekali** → pastikan dataset Sanity berstatus
  *Public* dan dokumennya sudah di-**Publish** (bukan hanya draft).

## Unduhan APK KeuanganKu

APK KeuanganKu v6.2 berukuran 27.263.220 byte (26,0 MiB), melewati batas
25 MiB per file Cloudflare Pages, jadi jangan ditaruh di `public/downloads/`.
Upload file `keuanganku-v6.2.apk` lewat panel Sanity pada proyek
**KeuanganKu** di field **File unduhan (APK/ZIP)**, lalu Publish. Tombol
**Unduh APK v6.2 (26 MB)** akan muncul di halaman detail proyek; alamat
unduhnya aset Sanity, bukan Google Drive/GitHub. Deploy ulang Studio setelah
patch ini (`npm run studio:deploy`) supaya field file-nya muncul di panel.
