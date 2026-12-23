# PRD 3B — BelajarPas Landing Page

**Product:** BelajarPas — Kuis Gaya Belajar  
**Document:** Product Requirements Document (PRD)  
**Version:** 1.0  
**Date:** 23 Desember 2026  
**Status:** Planning  
**Target deployment:** Vercel

---

## 1. Product Overview

### 1.1 Background

BelajarPas merupakan produk digital fiktif berupa kuis gaya belajar untuk siswa SMA dan mahasiswa. Pengguna dapat menjawab delapan pertanyaan untuk mengetahui kecenderungan preferensi belajarnya, yaitu Visual, Auditori, atau Kinestetik.

Landing page berfungsi sebagai halaman pengenalan produk. Halaman ini menjelaskan masalah yang ingin dibantu, manfaat kuis, kategori gaya belajar, serta cara mengikuti kuis. Tujuan utamanya adalah mengarahkan pengunjung ke aplikasi kuis.

### 1.2 Landing Page Goals

1. Memperkenalkan BelajarPas kepada calon pengguna.
2. Menjelaskan tujuan dan manfaat kuis.
3. Membantu pengunjung memahami cara kerja kuis.
4. Mendorong pengunjung menekan tombol mulai kuis.
5. Memberikan pengalaman yang nyaman pada desktop maupun smartphone.

### 1.3 Target Audience

- Siswa SMA yang ingin mengeksplorasi preferensi belajarnya.
- Mahasiswa yang ingin mencoba pendekatan belajar yang sesuai dengan preferensinya.

### 1.4 Primary Conversion Goal

Pengunjung menekan tombol **Mulai Kuis** dan diarahkan ke halaman aplikasi kuis.

Secondary goals:

- Pengunjung memahami tiga kategori gaya belajar.
- Pengunjung membaca cara kerja kuis.
- Pengunjung tertarik mencoba kuis.

---

## 2. Scope

### 2.1 In Scope

- Satu halaman landing page.
- Navigasi sederhana.
- Hero section.
- Problem section.
- Benefits / learning styles section.
- How It Works section.
- Final CTA section.
- Footer.
- Tombol CTA yang mengarah ke aplikasi kuis.
- Responsive design.
- Persiapan struktur untuk tracking dasar, tanpa memasang Meta Pixel aktual pada tahap ini.

### 2.2 Out of Scope

- Sistem pembayaran.
- Login atau registrasi.
- Backend dan database.
- Dashboard administrator.
- Blog atau CMS.
- Formulir kontak yang mengirim data ke server.
- Integrasi email marketing.
- Implementasi Meta Pixel aktual pada tahap ini.
- Sistem analytics yang memerlukan akun eksternal.

---

## 3. Landing Page Structure

Landing page terdiri dari lima section utama dan footer.

### 3.1 Section 1 — Hero

**Purpose:** Menarik perhatian pengunjung dan menjelaskan produk secara singkat.

**Headline:**

> Kenali Gaya Belajarmu, Temukan Cara Belajar yang Lebih Pas!

**Subheadline:**

> Setiap orang punya cara belajar yang berbeda. Yuk, cari tahu kecenderungan gaya belajarmu melalui kuis singkat dari BelajarPas.

**Primary CTA:**

`Mulai Kuis Sekarang`

**CTA destination:**

```text
/quiz.html
```

**Content elements:**

- Logo atau nama BelajarPas.
- Headline.
- Subheadline.
- Ilustrasi kegiatan belajar.
- Tombol CTA.

### 3.2 Section 2 — Problem

**Purpose:** Menjelaskan masalah yang relevan dengan target pengguna.

**Headline:**

> Sudah Belajar Lama, Tapi Masih Sulit Memahami Materi?

**Supporting content:**

- Tidak semua metode belajar terasa cocok bagi setiap orang.
- Pengguna mungkin belum mengetahui cara belajar yang paling nyaman baginya.
- Pengguna membutuhkan kesempatan untuk mengeksplorasi preferensi belajarnya.

**Visual direction:** Ilustrasi siswa yang sedang belajar dan mencoba memahami materi.

### 3.3 Section 3 — Benefits / Learning Styles

**Purpose:** Memperkenalkan tiga kategori hasil kuis dan manfaat yang dapat diperoleh pengguna.

**Headline:**

> Temukan Cara Belajar yang Lebih Sesuai dengan Preferensimu.

Tiga kategori yang ditampilkan:

| Category | Description | Example |
|---|---|---|
| Visual | Cenderung menyukai informasi berupa gambar dan diagram. | Mind map, ilustrasi, catatan visual. |
| Auditori | Cenderung menyukai informasi melalui suara dan diskusi. | Podcast edukasi, diskusi, penjelasan verbal. |
| Kinestetik | Cenderung menyukai praktik dan aktivitas langsung. | Eksperimen, simulasi, latihan. |

**Visual direction:** Tiga card dengan ilustrasi berbeda, deskripsi singkat, dan warna yang konsisten.

### 3.4 Section 4 — How It Works

**Purpose:** Menjelaskan proses mengikuti kuis agar pengguna memahami apa yang akan dilakukan.

**Headline:**

> Hanya 4 Langkah untuk Mengenali Preferensi Belajarmu

Steps:

1. **Mulai kuis** — Tekan tombol mulai pada halaman BelajarPas.
2. **Jawab 8 pertanyaan** — Pilih jawaban yang paling menggambarkan preferensi belajar.
3. **Isi nama dan email** — Lengkapi formulir sebelum hasil ditampilkan.
4. **Lihat hasil** — Ketahui kecenderungan gaya belajar dan tips singkat.

### 3.5 Section 5 — Final CTA

**Purpose:** Mendorong pengunjung yang sudah membaca informasi untuk memulai kuis.

**Headline:**

> Siap Mengenal Cara Belajarmu?

**Supporting text:**

> Mulai langkah kecil untuk memahami preferensi belajarmu bersama BelajarPas.

**CTA:**

`Coba Kuis Gratis`

**CTA destination:**

```text
/quiz.html
```

### 3.6 Footer

Footer memuat:

- Nama atau logo BelajarPas.
- Deskripsi singkat produk.
- Tautan navigasi sederhana.
- Disclaimer bahwa hasil kuis merupakan refleksi preferensi belajar dan bukan diagnosis.

---

## 4. User Flow

1. Pengunjung membuka URL landing page BelajarPas.
2. Pengunjung melihat hero section.
3. Pengunjung membaca headline dan subheadline.
4. Pengunjung dapat menekan CTA pada hero section atau melanjutkan membaca.
5. Pengunjung melihat masalah yang diangkat.
6. Pengunjung mengenal tiga kategori gaya belajar.
7. Pengunjung membaca cara kerja kuis.
8. Pengunjung menekan tombol CTA.
9. Browser membuka halaman aplikasi kuis (`/quiz.html`).
10. Pengunjung memulai kuis.

### User Flow Diagram

```text
Visitor
   |
   v
Landing Page
   |
   v
Hero Section
   |
   +----------------------+
   |                      |
   v                      v
Click Hero CTA       Explore Content
   |                      |
   |                      v
   |                 Problem Section
   |                      |
   |                      v
   |                 Benefits Section
   |                      |
   |                      v
   |                 How It Works
   |                      |
   |                      v
   |                 Final CTA
   |                      |
   +----------+-----------+
              |
              v
         Quiz Page
         /quiz.html
              |
              v
         Start Quiz
```

---

## 5. Content and Copy Requirements

| Section | Required Content |
|---|---|
| Hero | Headline, subheadline, CTA, illustration |
| Problem | Masalah yang relevan dengan target pengguna |
| Benefits | Tiga kategori gaya belajar dan deskripsinya |
| How It Works | Empat langkah mengikuti kuis |
| Final CTA | Headline, supporting text, CTA |
| Footer | Identitas produk dan disclaimer |

Konten harus:

- Menggunakan bahasa Indonesia yang sederhana.
- Mudah dipahami siswa SMA dan mahasiswa.
- Tidak menggunakan klaim berlebihan.
- Menggunakan kalimat singkat dan jelas.
- Memiliki CTA yang konsisten.

---

## 6. UI/UX Requirements

### 6.1 Design Direction

Konsep desain:

- Modern.
- Clean.
- Friendly.
- Edukatif.
- Tidak terlalu formal.
- Menggunakan ilustrasi yang relevan dengan kegiatan belajar.

### 6.2 Color Direction

Palet warna awal:

| Usage | Color |
|---|---|
| Primary | Pastel Pink |
| Secondary | Lavender |
| Background | Off-white / White |
| Accent | Soft Blue |
| Text | Dark Navy / Dark Gray |

Warna final dapat disesuaikan selama proses implementasi, dengan tetap menjaga kontras dan keterbacaan.

### 6.3 Typography

- Gunakan font sans-serif.
- Headline memiliki hierarki yang jelas.
- Body text mudah dibaca.
- Ukuran font menyesuaikan viewport.

### 6.4 Layout

- Navigasi sederhana.
- Hero section memiliki headline dan ilustrasi.
- Setiap section memiliki spacing yang cukup.
- Gunakan card untuk menampilkan kategori gaya belajar.
- CTA harus mudah ditemukan.
- Hindari elemen yang tidak mendukung tujuan halaman.

### 6.5 Mobile Responsive Requirements

Tampilan mobile menjadi prioritas karena target pengguna kemungkinan besar mengakses halaman melalui smartphone.

Ketentuan:

1. Navigasi dapat menggunakan hamburger menu jika diperlukan.
2. Hero section berubah menjadi layout vertikal.
3. Headline dan body text tetap mudah dibaca.
4. Ilustrasi tidak menutupi konten.
5. Card kategori disusun vertikal atau menggunakan layout yang nyaman.
6. Tombol CTA memiliki ukuran yang mudah disentuh.
7. Tidak ada horizontal overflow.
8. Spacing antar-section tetap konsisten.

---

## 7. Functional Requirements

| ID | Requirement | Description | Priority |
|---|---|---|---|
| LP-01 | Navigation | Menampilkan identitas produk dan navigasi sederhana. | Should |
| LP-02 | Hero Section | Menampilkan headline, subheadline, ilustrasi, dan CTA. | Must |
| LP-03 | Problem Section | Menjelaskan masalah yang relevan dengan target pengguna. | Must |
| LP-04 | Benefits Section | Menampilkan tiga kategori gaya belajar. | Must |
| LP-05 | How It Works | Menjelaskan empat langkah mengikuti kuis. | Must |
| LP-06 | Final CTA | Menampilkan ajakan memulai kuis. | Must |
| LP-07 | Quiz Navigation | CTA mengarahkan pengguna ke `/quiz.html`. | Must |
| LP-08 | Footer | Menampilkan identitas produk dan disclaimer. | Should |
| LP-09 | Responsive Layout | Layout menyesuaikan ukuran layar. | Must |

---

## 8. Technical Requirements

### 8.1 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Struktur landing page |
| CSS3 | Styling dan responsive layout |
| Vanilla JavaScript | Interaksi navigasi jika diperlukan |
| GitHub | Repository dan version control |
| Vercel | Hosting dan deployment |

Tidak menggunakan WordPress, page builder, frontend framework, backend, atau database.

### 8.2 Proposed Project Structure

Landing page dan aplikasi kuis berada dalam satu repository.

```text
belajarpas/
├── index.html
├── quiz.html
├── css/
│   ├── style.css
│   └── quiz.css
├── js/
│   ├── main.js
│   ├── quiz.js
│   └── questions.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

### 8.3 CTA Navigation

Seluruh tombol utama yang mengarahkan pengguna untuk mencoba kuis menggunakan tujuan yang konsisten:

```html
<a href="/quiz.html">Mulai Kuis Sekarang</a>
```

Implementasi final dapat menggunakan elemen HTML yang sesuai dengan desain dan kebutuhan navigasi.

---

## 9. Tracking Preparation

Tracking aktual bukan bagian dari implementasi wajib landing page pada tahap ini. Namun, struktur interaksi dirancang agar dapat mendukung tracking dasar di kemudian hari.

Rancangan event:

| Event | Trigger | Purpose |
|---|---|---|
| PageView | Pengunjung membuka landing page | Mencatat kunjungan |
| ViewContent | Pengunjung melihat konten utama | Mengukur interaksi dengan konten |
| QuizStart | Pengunjung memulai kuis | Mengukur jumlah pengguna yang memulai kuis |
| Lead | Pengguna berhasil mengirim nama dan email pada aplikasi kuis | Mengukur pengiriman formulir |
| QuizComplete | Pengguna menyelesaikan proses kuis | Mengukur penyelesaian kuis |

Catatan:

- Meta Pixel belum dipasang pada tahap ini.
- UTM parameters direncanakan pada tautan campaign yang dibagikan tim iklan.
- Jangan mengirimkan nama atau email mentah sebagai parameter event.
- Event Lead hanya dipicu setelah formulir berhasil dikirim dan divalidasi.
- Event tidak boleh dipicu hanya karena tombol diklik jika tindakan sebenarnya belum berhasil.

Contoh UTM:

```text
https://www.contoh-belajarpas.id/?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_gaya_belajar
```

---

## 10. Non-Functional Requirements

| Aspect | Requirement |
|---|---|
| Performance | Halaman ringan dan cepat dimuat. |
| Usability | Informasi mudah ditemukan dan dipahami. |
| Responsive | Mendukung desktop, tablet, dan smartphone. |
| Compatibility | Mendukung browser modern. |
| Accessibility | Kontras teks dan ukuran tombol memadai. |
| Maintainability | HTML, CSS, dan JavaScript terorganisasi. |
| Consistency | Desain landing page konsisten dengan aplikasi kuis. |

---

## 11. Testing Plan

| Test ID | Scenario | Expected Result |
|---|---|---|
| LP-TC-01 | Membuka landing page | Halaman tampil normal. |
| LP-TC-02 | Memeriksa hero section | Headline, subheadline, dan CTA terlihat. |
| LP-TC-03 | Memeriksa problem section | Informasi masalah tampil dengan benar. |
| LP-TC-04 | Memeriksa benefits section | Tiga kategori ditampilkan. |
| LP-TC-05 | Memeriksa how it works | Empat langkah ditampilkan. |
| LP-TC-06 | Menekan hero CTA | Browser membuka `/quiz.html`. |
| LP-TC-07 | Menekan final CTA | Browser membuka `/quiz.html`. |
| LP-TC-08 | Membuka pada smartphone | Layout responsive. |
| LP-TC-09 | Menguji navigasi | Tautan berfungsi. |
| LP-TC-10 | Menguji footer | Identitas dan disclaimer tampil. |

---

## 12. Acceptance Criteria

- [ ] Landing page memiliki hero section.
- [ ] Terdapat headline dan subheadline yang jelas.
- [ ] Terdapat problem section.
- [ ] Terdapat benefits section.
- [ ] Tiga kategori gaya belajar dijelaskan.
- [ ] Terdapat how it works section.
- [ ] Terdapat final CTA.
- [ ] CTA mengarah ke `/quiz.html`.
- [ ] Terdapat footer dan disclaimer.
- [ ] Tampilan responsive pada smartphone.
- [ ] Tidak ada horizontal overflow.
- [ ] Landing page dapat diakses melalui deployment Vercel.

---

## 13. Development Plan

| Phase | Activities | Deliverable |
|---|---|---|
| 1. Content Planning | Menyiapkan copywriting dan konten setiap section. | Landing page content |
| 2. Structure | Membuat struktur HTML. | HTML sections |
| 3. Styling | Mengimplementasikan warna, typography, layout, dan ilustrasi. | Styled landing page |
| 4. Responsive | Mengatur layout untuk berbagai viewport. | Responsive page |
| 5. Navigation | Menghubungkan CTA ke halaman kuis. | Working navigation |
| 6. Testing | Menguji konten, navigasi, dan responsive. | Tested landing page |
| 7. Deployment | Deploy bersama aplikasi kuis ke Vercel. | Public landing page URL |

---

## 14. AI-Assisted Development

AI yang digunakan adalah ChatGPT Free Tier.

AI akan membantu:

- Brainstorming dan penyusunan konten.
- Menyusun struktur HTML.
- Mengembangkan CSS.
- Membuat responsive layout.
- Membantu implementasi navigasi.
- Menganalisis error.
- Memberikan saran perbaikan UI/UX.

Developer bertanggung jawab untuk menentukan kebutuhan, memeriksa kode, menguji hasil, dan memastikan halaman sesuai PRD.

Implementasi dilakukan bertahap agar setiap perubahan dapat diperiksa sebelum melanjutkan.

---

## 15. Deployment Plan

Landing page dan aplikasi kuis menggunakan satu repository GitHub dan satu project Vercel.

Target URL:

```text
https://belajarpas.vercel.app/
```

Landing page menggunakan root path:

```text
/
```

Aplikasi kuis menggunakan:

```text
/quiz.html
```

Langkah deployment:

1. Push source code ke repository GitHub.
2. Import repository ke Vercel.
3. Pilih framework preset `Other`.
4. Gunakan root directory repository.
5. Jalankan deployment.
6. Uji landing page.
7. Uji seluruh tombol CTA.
8. Pastikan halaman kuis dapat dibuka melalui navigasi.
9. Uji tampilan pada desktop dan smartphone.

URL di atas merupakan contoh target dan belum menjadi URL aktif.

---

## 16. Risks and Constraints

| Risk / Constraint | Mitigation |
|---|---|
| Konten terlalu panjang | Gunakan copywriting singkat dan section yang jelas. |
| CTA kurang terlihat | Gunakan warna kontras dan penempatan strategis. |
| Tampilan mobile tidak nyaman | Prioritaskan mobile responsive testing. |
| Ilustrasi memperlambat halaman | Gunakan aset yang dioptimalkan. |
| Navigasi menuju kuis gagal | Uji seluruh CTA sebelum deployment. |
| Klaim gaya belajar berlebihan | Gunakan bahasa preferensi belajar dan disclaimer. |

---

## 17. Final Deliverables

1. Source code landing page.
2. Repository GitHub bersama aplikasi kuis.
3. Tautan landing page publik dari Vercel.
4. Screenshot landing page desktop.
5. Screenshot landing page mobile.
6. Prompt utama dan dokumentasi penggunaan AI.
7. Catatan testing.
8. Refleksi singkat proses pengerjaan.

---

**End of PRD 3B**
