# Product Requirements Document (PRD): Website Portofolio Web Desain

================================================================================
ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL)
================================================================================

## 1. Nama Projek & Problem Statement
- **Nama Projek:** Portofolio Web Desain *(nama brand/studio dapat diganti bebas oleh pemilik melalui berkas konfigurasi data)*
- **Problem Statement:**
  Sebagai desainer web yang ingin menarik klien baru, menampilkan hasil karya hanya lewat kiriman gambar di chat atau tautan terpisah sering kali terlihat kurang meyakinkan dan menyulitkan calon klien menilai kualitas desain secara utuh. Dibutuhkan sebuah website portofolio statis yang ringan, rapi, profesional, nyaman dibuka di HP maupun laptop, serta mempermudah calon klien memilih kategori desain dan langsung menghubungi via WhatsApp atau Email.

---

## 2. Peran Pengguna
1. **Pengunjung / Calon Klien:**
   - Melihat profil desainer, daftar layanan, dan metrik ringkas pengalaman.
   - Menyaring karya berdasarkan kategori (misalnya: *Semua*, *Landing Page*, *Company Profile*, *Toko Online*).
   - Membuka popup detail proyek untuk melihat penjelasan, fitur desain, dan tautan demo/Figma.
   - Mengirimkan pesan konsultasi proyek langsung ke WhatsApp atau Email.
2. **Pemilik Portofolio (Desainer Web):**
   - Memperbarui informasi profil, layanan, nomor WhatsApp, email, dan daftar proyek karya melalui satu berkas data terpisah (`data/portfolio.js`) dan folder gambar (`assets/images/`), tanpa harus mengotak-atik kode tata letak HTML/CSS.

---

## 3. Arsitektur & Lingkungan Kerja
- **Pendekatan Arsitektur:** Modular Statis (Client-Side) — ringan, tanpa server backend berbayar, siap di-upload gratis ke **GitHub Pages**, **Vercel**, atau **Cloudflare Pages**.
- **Struktur Berkas Rencana:**
  - `index.html` — Kerangka semantik halaman utama (tanpa data karya yang di-hardcode).
  - `css/styles.css` — Tata letak responsif Mobile-First, palet warna Clean & Modern (Anti-AI: Slate/Deep Navy), mikro-interaksi halus.
  - `js/app.js` — Logika render dinamis dari sumber data, filter kategori, pencarian/paginasi sisi klien, popup detail proyek, validator & generator tautan WhatsApp, serta toast notifikasi kustom.
  - `data/portfolio.js` — Berkas data terpisah berisi profil brand, layanan, kategori, dan daftar proyek karya (mudah diedit pemilik).
  - `assets/images/` — Folder penyimpanan tangkapan layar/mockup hasil web desain.
- **Pemeriksaan Batasan Teknis (Technical Reality Check):**
  - *Kendala:* Jika data disimpan sebagai file `.json` lalu dibaca menggunakan `fetch()`, browser modern akan memblokirnya (CORS error) apabila pengguna mencoba membuka `index.html` dengan cara klik-ganda langsung dari Windows Explorer (`file://`).
  - *Solusi:* Data disimpan di berkas terpisah `data/portfolio.js` dalam format struktur data terisolasi. Dengan cara ini, website tetap bersih (data terpisah 100% dari logika UI), bisa langsung dibuka dengan klik-ganda di laptop tanpa server tambahan, dan tetap siap di-hosting online kapan saja.

---

## 4. Alur Kerja Aplikasi (User Flow)
1. **Halaman Dibuka:** Pengunjung melihat bagian perkenalan (Hero) berisi nama brand, ringkasan keahlian web desain, tombol ajakan (*Lihat Karya* & *Konsultasi Gratis*), serta kartu ringkasan singkat (grid 2–3 kolom).
2. **Menjelajahi Layanan:** Pengunjung melihat layanan web desain yang ditawarkan (misal: Desain Landing Page, Redesign Website, UI/UX Toko Online).
3. **Menyaring & Memilih Karya:** Pengunjung menekan tombol filter kategori atau mengetik kata kunci pencarian. Daftar kartu karya diperbarui secara instan tanpa memuat ulang halaman.
4. **Melihat Detail Karya (Popup Modal):** Saat salah satu kartu karya diklik, muncul jendela popup berisi gambar besar karya, nama proyek, kategori, masalah yang diselesaikan, hasil/fitur utama, tombol buka link demo/Figma (jika ada), dan tombol *"Pesan Desain Serupa"*.
5. **Menghubungi Pemilik (Konversi Klien):**
   - Jika klik *"Pesan Desain Serupa"* di dalam popup, halaman menggulir ke formulir konsultasi dan otomatis mengisi jenis proyek yang diminati.
   - Pengunjung mengisi nama, jenis website yang diinginkan, dan pesan singkat, lalu menekan **Kirim ke WhatsApp**. Sistem memvalidasi isian, menyusun format pesan rapi, dan membuka WhatsApp (`https://wa.me/...`). Tersedia juga tombol salin/kirim ke Email.

---

## 5. Desain Basis Data (Skema Berkas Data `data/portfolio.js`)
Semua data menggunakan penamaan kunci yang bersih dan konsisten:

### A. Entitas `profileData` (Profil & Kontak Pemilik)
| Nama Field | Tipe Data | Keterangan | Contoh Isi |
| :--- | :--- | :--- | :--- |
| `brandName` | String | Nama desainer atau studio | `"Studio Raka Design"` |
| `tagline` | String | Judul utama di bagian atas | `"Merancang Website Rapi yang Mengubah Pengunjung Jadi Klien"` |
| `bio` | String | Perkenalan singkat (1–2 kalimat) | `"Membantu UMKM dan bisnis lokal memiliki tampilan web modern..."` |
| `whatsappNumber` | String | Nomor WA format internasional tanpa `+` | `"6281234567890"` |
| `emailAddress` | String | Alamat email aktif | `"halo@contohstudio.com"` |
| `location` | String | Kota / ketersediaan kerja | `"Indonesia (Remote)"` |
| `stats` | Array of Object | 3 kartu metrik ringkas (`label`, `value`) | `[{ label: "Proyek Selesai", value: "15+" }, ...]` |

### B. Entitas `servicesData` (Daftar Layanan)
| Nama Field | Tipe Data | Keterangan | Contoh Isi |
| :--- | :--- | :--- | :--- |
| `id` | String | Kode unik layanan | `"SRV-001"` |
| `title` | String | Nama layanan | `"Desain Landing Page"` |
| `description` | String | Penjelasan manfaat layanan | `"Halaman fokus promosi produk dengan alur baca jelas..."` |
| `iconKey` | String | Kunci ikon SVG vektor | `"layout"` |

### C. Entitas `projectsData` (Daftar Karya Portofolio)
| Nama Field | Tipe Data | Keterangan | Contoh Isi |
| :--- | :--- | :--- | :--- |
| `id` | String | Kode unik sekuensial (`PRJ-YYYYMM-XXX`) | `"PRJ-202612-001"` |
| `title` | String | Nama proyek desain | `"Website Kopi Nusantara"` |
| `category` | String | Kategori filter | `"Landing Page"` |
| `clientName` | String | Nama klien atau proyek konsep | `"Kopi Nusantara (Klien UMKM)"` |
| `year` | String | Tahun pembuatan | `"2026"` |
| `imageUrl` | String | Path gambar lokal atau URL gambar | `"assets/images/karya-1.png"` *(atau ilustrasi SVG placeholder bawaan jika gambar belum diisi)* |
| `summary` | String | Ringkasan singkat 1–2 baris di kartu | `"Desain ulang katalog kopi dan alur pesan cepat via WhatsApp."` |
| `problem` | String | Tantangan desain yang diselesaikan | `"Tampilan lama sulit dibaca di HP dan tombol pesan tersembunyi."` |
| `solution` | String | Pendekatan desain yang diterapkan | `"Struktur hero fokus produk, kartu menu rapi, dan CTA lengket di HP."` |
| `tools` | Array of String | Alat/teknologi desain | `["Figma", "HTML & CSS", "Responsif"]` |
| `demoUrl` | String | Tautan preview live / Figma (boleh kosong `""`) | `"https://contoh-demo.vercel.app"` |

---

## 6. Aturan Validasi & Logika Khusus
1. **Penomoran ID Karya Sekuensial:** Setiap proyek dalam daftar menggunakan format standar `PRJ-YYYYMM-XXX` (contoh: `PRJ-202612-001`).
2. **Validasi & Sanitasi Formulir Konsultasi:**
   - Wajib mencegah reload halaman dengan `event.preventDefault()`.
   - Field *Nama Pengunjung* (minimal 2 karakter) dan *Kebutuhan/Pesan* (minimal 10 karakter) wajib terisi sebelum membuka tautan WhatsApp.
   - Seluruh teks input disanitasi (`trim()` dan `encodeURIComponent()`) agar karakter khusus seperti tanda petik atau simbol `&` tidak merusak tautan WhatsApp.
   - Tombol kirim menonaktifkan klik ganda sementara saat memproses dan selalu dipulihkan kembali jika terjadi validasi gagal.
3. **Pengikatan Event Aman (Safe Dynamic Event Binding):**
   - Setiap kartu karya memakai atribut `data-project-id` dengan *event delegation*, tidak memakai inline `onclick="openModal('...')"`, sehingga aman apabila judul proyek mengandung tanda kutip.
4. **Notifikasi Kustom:**
   - Mengganti seluruh `alert()` bawaan browser dengan komponen *Toast Notification* kustom yang halus saat email berhasil disalin atau validasi form gagal.
5. **Penanganan Gambar Belum Tersedia:**
   - Jika pemilik belum sempat memasukkan file screenshot ke folder `assets/images/`, sistem menampilkan pratinjau rangka mockup vektor SVG yang bersih (bukan ikon gambar rusak/broken image).

---

## 7. Rencana Antarmuka (UI/UX Anti-AI & Mobile-Friendly)
- **Palet Warna & Tipografi:**
  - Latar utama: Putih hangat / Slate sangat muda (`#F8FAFC`), permukaan kartu putih bersih (`#FFFFFF`), aksen utama Deep Navy (`#0F172A`) dan Indigo/Slate profesional (`#334155` / `#2563EB`), teks utama kontras tinggi.
  - Tanpa gradasi ungu klise dan tanpa emoji berlebihan; seluruh ikon menggunakan SVG garis minimalis seragam.
- **Komponen Halaman:**
  1. **Navbar Responsif:** Logo/Nama Brand di kiri, 4 tautan utama (*Beranda*, *Karya*, *Layanan*, *Kontak*) di kanan pada desktop; pada layar HP berubah menjadi tombol menu drawer yang rapi.
  2. **Hero & Kartu Metrik:** Perkenalan tajam + 2 tombol CTA utama + Grid metrik 3 kolom sejajar (kompak, tidak menumpuk ke bawah memakan layar).
  3. **Bagian Karya (Portfolio Grid):** Bilah filter kategori + kotak cari cepat + Grid kartu proyek (1 kolom di HP, 2–3 kolom di tablet/laptop) dengan efek hover halus (`transition: all 0.2s ease`) dan teks terbaca utuh tanpa terpotong paksa.
  4. **Modal Detail Proyek:** Tampilan lightbox modern untuk membaca studi kasus singkat + tombol buka demo + tombol *"Pesan Desain Seperti Ini"*.
  5. **Bagian Layanan & Cara Kerja:** Grid kartu layanan 3 kolom yang jelas.
  6. **Bagian Kontak & Formulir Konsultasi:** Formulir terarah ke WhatsApp + tombol salin Email + tautan media sosial profesional.
  7. **Footer:** Ringkas dan bersih.

---

## 8. Kriteria Pengujian
- [ ] File `index.html` dapat dibuka langsung dengan lancar di browser desktop maupun tampilan layar HP (360px–430px) tanpa scroll horizontal yang merusak tata letak.
- [ ] Klik tombol filter kategori menampilkan karya yang sesuai kategori; klik *"Semua"* mengembalikan seluruh karya.
- [ ] Pencarian kata kunci menyaring karya secara akurat.
- [ ] Mengklik kartu karya membuka Modal Detail yang menampilkan informasi proyek lengkap, dan tombol tutup (X / klik luar modal / tombol `Esc`) menutup modal dengan mulus.
- [ ] Mengisi formulir konsultasi lalu menekan kirim saat field kosong memunculkan pesan peringatan kustom (bukan `alert()` browser); saat valid, membuka tautan `wa.me` dengan format pesan yang rapi.
- [ ] Klik tombol salin Email menyalin alamat email dan menampilkan notifikasi toast sukses.

================================================================================
ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)
================================================================================

- **Status Arsitektur & Lingkungan Aktif:**
  Implementasi Awal Selesai. Website Statis Modular (`index.html`, `css/styles.css`, `js/app.js`, `data/portfolio.js`, `assets/images/`), target responsif Mobile & Desktop, gaya desain Clean & Modern (Anti-AI). Siap dibuka lokal maupun di-deploy ke GitHub Pages / Vercel.
- **Skema Struktur Data Terkini:**
  - `window.PORTFOLIO_DATA.profileData` (`brandName`, `roleLabel`, `tagline`, `bio`, `whatsappNumber`, `emailAddress`, `location`, `availabilityText`, `stats`)
  - `window.PORTFOLIO_DATA.servicesData` (`id`, `title`, `description`, `iconKey`)
  - `window.PORTFOLIO_DATA.projectsData` (`id` berformat `PRJ-YYYYMM-XXX`, `title`, `category`, `clientName`, `year`, `imageUrl`, `accentColor`, `summary`, `problem`, `solution`, `tools`, `demoUrl`)
- **Logika Bisnis & Interaksi Berlaku:**
  - Seluruh elemen profil, layanan, dan karya dirender dinamis dari `data/portfolio.js` ke DOM tanpa hardcode di `index.html`.
  - Filter kategori & pencarian real-time + paginasi muat lebih banyak (`PAGE_SIZE = 6`) terhadap `projectsData`.
  - Modal detail proyek terikat melalui `data-project-id` (*event delegation*), mendukung fallback mockup vektor SVG bila `imageUrl` kosong/gagal muat, dan tombol *"Pesan Desain Serupa"* mengisi otomatis formulir konsultasi.
  - Formulir konsultasi memvalidasi input, mencegah klik ganda, menyusun pesan rapi, dan membuka URL WhatsApp (`https://wa.me/{nomor}?text={pesan}`).
- **Log Pembaruan Resmi:**
  - `2026-12-03`: Penyusunan Blueprint Awal `prd.md` berdasarkan hasil wawancara penemuan kebutuhan (Jalur A).
  - `2026-12-03`: Eksekusi pembuatan seluruh berkas website portofolio statis modular (`index.html`, `css/styles.css`, `js/app.js`, `data/portfolio.js`, `assets/images/README.txt`).
  - `2026-12-04`: Memperbarui profil brand (`Fadhilul adib`) serta menambahkan karya nyata pertama `PRJ-202612-001` (**Amber Padel Club — Bandung**, `https://amber-padel-club.vercel.app/`) ke `data/portfolio.js`.
