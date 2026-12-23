# PRD 3A — BelajarPas Quiz Application

**Product:** BelajarPas — Kuis Gaya Belajar  
**Document:** Product Requirements Document (PRD)  
**Version:** 1.0  
**Date:** 23 Desember 2026  
**Status:** Planning  
**Target deployment:** Vercel

---

## 1. Product Overview
### 1.1 Background

Setiap orang memiliki preferensi yang berbeda ketika mempelajari informasi. Sebagian orang lebih menyukai gambar dan diagram, sebagian lebih nyaman mendengarkan penjelasan, sedangkan sebagian lainnya lebih menyukai praktik langsung.

BelajarPas merupakan aplikasi kuis sederhana yang membantu siswa SMA dan mahasiswa mengenali kecenderungan preferensi belajar melalui delapan pertanyaan. Setelah menjawab pertanyaan, pengguna mengisi nama dan email dummy sebelum hasil ditampilkan.

Hasil kuis mencakup kategori Visual, Auditori, atau Kinestetik beserta deskripsi dan tips belajar singkat.

> Hasil kuis hanya digunakan sebagai refleksi preferensi belajar, bukan diagnosis atau klasifikasi ilmiah yang mutlak.

### 1.2 Product Goals

1. Membantu pengguna mengenali kecenderungan preferensi belajarnya.
2. Menyediakan pengalaman kuis yang sederhana dan mudah dipahami.
3. Menampilkan hasil beserta tips belajar yang relevan.
4. Menyediakan aplikasi yang dapat dicoba melalui tautan publik.
5. Menunjukkan proses perancangan dan pengembangan produk digital dengan bantuan AI.

### 1.3 Target Users

- **Siswa SMA:** ingin mengeksplorasi cara belajar yang dirasa nyaman untuk kegiatan sekolah.
- **Mahasiswa:** ingin mengeksplorasi pendekatan belajar yang dapat dicoba untuk kegiatan perkuliahan.

### 1.4 Success Criteria

Aplikasi dianggap memenuhi tujuan apabila pengguna dapat menyelesaikan delapan pertanyaan, mengisi nama dan email, lalu melihat hasil dan tips tanpa memerlukan akun atau penyimpanan data di server.

---

## 2. Scope

### 2.1 In Scope

- Halaman pengantar kuis.
- Kuis yang terdiri dari delapan pertanyaan.
- Tiga pilihan jawaban untuk setiap pertanyaan.
- Progress indicator.
- Perhitungan skor Visual, Auditori, dan Kinestetik.
- Formulir nama dan email sebelum hasil ditampilkan.
- Validasi formulir.
- Halaman hasil dan tips belajar.
- Fitur mengulang kuis.
- Tampilan responsive untuk desktop, tablet, dan smartphone.

### 2.2 Out of Scope

- Login dan registrasi akun.
- Backend atau REST API.
- Database.
- Penyimpanan riwayat kuis.
- Email verification atau pengiriman email.
- Dashboard administrator.
- Pembayaran atau subscription.
- Analisis berbasis AI terhadap jawaban pengguna.
- Penyimpanan data pribadi ke server.
- Implementasi Meta Pixel aktual pada tahap ini.

---

## 3. Functional Requirements

| ID | Requirement | Description | Priority |
|---|---|---|---|
| FR-01 | Quiz Introduction | Menampilkan pengenalan singkat dan tombol mulai kuis. | Must |
| FR-02 | Quiz Questions | Menampilkan delapan pertanyaan dengan tiga pilihan jawaban. | Must |
| FR-03 | Answer Selection | Pengguna memilih satu jawaban untuk setiap pertanyaan. | Must |
| FR-04 | Progress Indicator | Menampilkan progres pengerjaan kuis. | Should |
| FR-05 | Answer Validation | Pengguna tidak dapat melanjutkan sebelum memilih jawaban. | Must |
| FR-06 | Score Calculation | Menghitung skor ketiga kategori berdasarkan jawaban. | Must |
| FR-07 | User Information Form | Meminta nama dan email sebelum hasil ditampilkan. | Must |
| FR-08 | Form Validation | Memvalidasi nama dan format email. | Must |
| FR-09 | Result Page | Menampilkan kategori utama, deskripsi, dan tips belajar. | Must |
| FR-10 | Score Summary | Menampilkan distribusi skor ketiga kategori. | Should |
| FR-11 | Retake Quiz | Mengatur ulang kuis agar pengguna dapat mencoba kembali. | Should |

---

## 4. User Flow
1. Pengguna membuka halaman kuis.
2. Sistem menampilkan pengantar dan tombol **Mulai Kuis**.
3. Pengguna menekan tombol mulai.
4. Sistem menampilkan pertanyaan pertama.
5. Pengguna menjawab delapan pertanyaan secara berurutan.
6. Sistem memvalidasi bahwa setiap pertanyaan telah dijawab.
7. Setelah pertanyaan kedelapan, sistem menghitung skor.
8. Sistem menampilkan formulir nama dan email.
9. Pengguna mengisi dan mengirim formulir.
10. Sistem memvalidasi input.
11. Jika valid, sistem menampilkan hasil kuis dan tips.
12. Pengguna dapat mengulang kuis atau kembali ke landing page.

---

## 5. Quiz Content
### 5.1 Learning Preference Categories

| Category | Description |
|---|---|
| Visual | Cenderung menyukai informasi dalam bentuk gambar, diagram, warna, dan visualisasi. |
| Auditori | Cenderung menyukai informasi melalui suara, diskusi, dan penjelasan verbal. |
| Kinestetik | Cenderung menyukai pembelajaran melalui praktik, eksperimen, dan aktivitas langsung. |

### 5.2 Question Design

Kuis terdiri dari delapan pertanyaan. Setiap pertanyaan memiliki tiga pilihan jawaban yang masing-masing mewakili satu kategori.

Daftar fokus pertanyaan:

| No. | Question Focus |
|---|---|
| 1 | Preferensi ketika mempelajari materi baru |
| 2 | Cara mengingat informasi |
| 3 | Cara memahami penjelasan guru atau dosen |
| 4 | Kebiasaan ketika belajar untuk ujian |
| 5 | Cara menghadapi materi yang sulit |
| 6 | Cara memahami instruksi baru |
| 7 | Aktivitas yang disukai ketika belajar bersama |
| 8 | Cara mempelajari keterampilan baru |

Contoh pertanyaan:

**Ketika mempelajari materi baru, cara apa yang paling kamu sukai?**

- A. Melihat diagram, gambar, atau ilustrasi. — Visual
- B. Mendengarkan penjelasan atau diskusi. — Auditori
- C. Mencoba langsung melalui praktik. — Kinestetik

Pilihan jawaban untuk setiap pertanyaan harus dibuat natural dan bervariasi. Kategori tidak boleh selalu berada pada urutan pilihan yang sama.

---

## 6. Scoring Algorithm

### 6.1 Scoring Rules

Setiap jawaban yang dipilih memberikan satu poin kepada kategori yang terkait.

```text
visual_score = 0
auditory_score = 0
kinesthetic_score = 0

For each of the 8 answers:
    Add 1 point to the category associated with the selected answer.

The category with the highest score becomes the primary result.
```

Secara matematis:

\[
Score(c) = \sum_{i=1}^{8} I(answer_i = c)
\]

`I` bernilai 1 jika jawaban pada pertanyaan ke-i termasuk kategori c, dan 0 jika tidak.

### 6.2 Tie-Break Rule

Jika dua atau tiga kategori memiliki skor tertinggi yang sama, kategori yang dipilih paling terakhir di antara kategori-kategori yang seri menjadi hasil utama.

Aturan ini harus diterapkan secara konsisten dan diuji.

### 6.3 Result Output

Hasil menampilkan:

- Nama pengguna.
- Kategori gaya belajar utama.
- Deskripsi kategori.
- Skor Visual, Auditori, dan Kinestetik.
- Tips belajar berdasarkan kategori utama.

---

## 7. Result Content

| Category | Short Description | Learning Tips |
|---|---|---|
| Visual | Cenderung terbantu oleh gambar, diagram, dan informasi visual. | Gunakan mind map, diagram, catatan berwarna, dan video pembelajaran. |
| Auditori | Cenderung terbantu oleh suara, diskusi, dan penjelasan verbal. | Dengarkan podcast edukasi, berdiskusi, atau jelaskan materi dengan suara keras. |
| Kinestetik | Cenderung terbantu oleh praktik dan aktivitas langsung. | Kerjakan latihan, lakukan eksperimen, simulasi, dan praktik langsung. |

---

## 8. User Information Form

Formulir ditampilkan setelah seluruh pertanyaan selesai dan sebelum hasil kuis ditampilkan.

### Required Fields

| Field | Type | Validation |
|---|---|---|
| Nama | Text | Wajib diisi dan tidak boleh hanya berisi spasi. |
| Email | Email | Wajib diisi dan harus memiliki format email yang valid. |

### Data Handling

- Nama dan email hanya digunakan sementara untuk menampilkan hasil pada sesi browser.
- Data tidak dikirim ke server.
- Data tidak disimpan ke database.
- Tidak ada proses pengiriman email.
- Jangan mengirimkan nama atau email ke Meta Pixel maupun layanan analytics.

---

## 9. UI/UX Requirements
### 9.1 Main Screens

| Screen | Components |
|---|---|
| Quiz Introduction | Nama produk, deskripsi, tombol mulai |
| Quiz Questions | Nomor pertanyaan, progress bar, teks pertanyaan, pilihan jawaban, tombol lanjut |
| User Form | Input nama, input email, tombol submit |
| Result | Nama pengguna, kategori utama, deskripsi, skor, tips |
| Retake | Tombol ulangi kuis dan kembali ke landing page |

### 9.2 Design Direction

- Gaya visual modern, clean, friendly, dan edukatif.
- Gunakan warna pastel pink, lavender, putih, dan aksen biru.
- Gunakan typography sans-serif yang mudah dibaca.
- Gunakan card dengan sudut membulat dan spacing yang konsisten.
- CTA harus terlihat jelas.
- Hindari elemen dekoratif berlebihan.
- Gunakan ilustrasi yang relevan dan tidak mengganggu keterbacaan.

### 9.3 Responsive Design

- Layout harus menyesuaikan desktop, tablet, dan smartphone.
- Pilihan jawaban tersusun vertikal pada layar kecil.
- Tombol mudah disentuh.
- Teks tidak terpotong.
- Tidak ada horizontal overflow.
- Formulir dapat digunakan dengan nyaman pada layar smartphone.

---

## 10. Technical Architecture

### 10.1 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Struktur halaman dan formulir |
| CSS3 | Styling, layout, dan responsive design |
| Vanilla JavaScript | Interaksi, validasi, navigasi, dan perhitungan skor |
| Vercel | Hosting dan deployment |
| GitHub | Repository dan version control |

Tidak menggunakan frontend framework, backend, database, atau API eksternal.

### 10.2 Proposed Folder Structure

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

### 10.3 Application State

JavaScript mengelola state sementara, meliputi:

- Indeks pertanyaan saat ini.
- Jawaban yang telah dipilih.
- Skor setiap kategori.
- Nama dan email pengguna.
- Hasil kuis.

Tidak diperlukan penyimpanan permanen. Jika halaman di-refresh, pengguna dapat memulai kembali.

---

## 11. Non-Functional Requirements

| Aspect | Requirement |
|---|---|
| Performance | Halaman ringan dan tidak memerlukan pemrosesan server. |
| Usability | Alur kuis mudah dipahami pengguna baru. |
| Compatibility | Mendukung browser modern. |
| Responsive | Mendukung desktop, tablet, dan smartphone. |
| Validation | Input harus divalidasi sebelum hasil ditampilkan. |
| Privacy | Tidak ada pengiriman atau penyimpanan data pribadi ke server. |
| Reliability | Perhitungan skor harus konsisten dengan jawaban. |
| Maintainability | Kode dipisahkan berdasarkan fungsi dan mudah dipahami. |

---

## 12. Testing Plan

| Test ID | Scenario | Expected Result |
|---|---|---|
| TC-01 | Membuka halaman kuis | Halaman tampil normal. |
| TC-02 | Memulai kuis | Pertanyaan pertama ditampilkan. |
| TC-03 | Melanjutkan tanpa memilih jawaban | Sistem mencegah pengguna melanjutkan. |
| TC-04 | Menjawab seluruh pertanyaan | Formulir identitas ditampilkan. |
| TC-05 | Mengirim nama kosong | Validasi muncul. |
| TC-06 | Mengirim email tidak valid | Validasi muncul. |
| TC-07 | Mengirim data valid | Hasil kuis ditampilkan. |
| TC-08 | Menguji skor Visual tertinggi | Hasil Visual ditampilkan. |
| TC-09 | Menguji skor Auditori tertinggi | Hasil Auditori ditampilkan. |
| TC-10 | Menguji skor Kinestetik tertinggi | Hasil Kinestetik ditampilkan. |
| TC-11 | Menguji skor seri | Tie-break rule diterapkan. |
| TC-12 | Mengulang kuis | Jawaban dan skor di-reset. |
| TC-13 | Membuka melalui smartphone | Layout responsive. |

---

## 13. Acceptance Criteria

- [ ] Aplikasi memiliki delapan pertanyaan.
- [ ] Setiap pertanyaan memiliki tiga pilihan jawaban.
- [ ] Pengguna hanya dapat memilih satu jawaban per pertanyaan.
- [ ] Pengguna tidak dapat melewati pertanyaan tanpa menjawab.
- [ ] Progress kuis dapat terlihat.
- [ ] Sistem menghitung skor ketiga kategori.
- [ ] Formulir nama dan email muncul sebelum hasil.
- [ ] Input nama dan email divalidasi.
- [ ] Hasil tidak dapat ditampilkan sebelum formulir valid.
- [ ] Hasil menampilkan kategori, deskripsi, skor, dan tips.
- [ ] Fitur mengulang kuis berjalan.
- [ ] Data pengguna tidak dikirim ke server atau database.
- [ ] Aplikasi dapat digunakan pada desktop dan smartphone.
- [ ] Aplikasi dapat diakses melalui deployment Vercel.

---

## 14. Development Plan

| Phase | Activities | Deliverable |
|---|---|---|
| 1. Project Setup | Membuat repository dan struktur folder. | Project skeleton |
| 2. Quiz Interface | Membuat halaman pengantar dan pertanyaan. | Quiz UI |
| 3. Quiz Logic | Membuat data pertanyaan dan scoring. | Quiz functionality |
| 4. User Form | Membuat formulir dan validasi. | User form |
| 5. Result Page | Membuat hasil dan tips belajar. | Result UI |
| 6. Testing | Menguji alur, scoring, validasi, dan responsive. | Tested application |
| 7. Deployment | Menghubungkan GitHub dengan Vercel. | Public demo URL |

---

## 15. AI-Assisted Development

AI yang digunakan adalah ChatGPT Free Tier.

AI akan dimanfaatkan untuk:

- Membantu memahami dan menguraikan requirements.
- Menyusun struktur kode.
- Membantu implementasi HTML, CSS, dan JavaScript.
- Menjelaskan fungsi kode.
- Membantu menganalisis error.
- Memberikan alternatif solusi.
- Membantu menyusun dokumentasi.

Developer tetap bertanggung jawab untuk:

- Menentukan kebutuhan dan scope.
- Memeriksa kode yang dihasilkan AI.
- Menjalankan aplikasi.
- Melakukan pengujian.
- Memastikan hasil sesuai PRD.

Pengembangan dilakukan secara bertahap. AI tidak diminta membuat seluruh aplikasi sekaligus.

---

## 16. Deployment Plan

Deployment direncanakan menggunakan Vercel dengan repository GitHub yang sama dengan landing page.

Target URL:

```text
https://belajarpas.vercel.app/quiz.html
```

URL tersebut merupakan contoh target dan belum menjadi URL aktif.

Langkah deployment:

1. Push source code ke GitHub.
2. Import repository ke Vercel.
3. Pilih framework preset `Other`.
4. Gunakan root directory repository.
5. Jalankan deployment.
6. Uji halaman kuis melalui URL publik.
7. Periksa seluruh fitur dan tampilan responsive.

---

## 17. Project Constraints and Risks

| Constraint / Risk | Mitigation |
|---|---|
| Waktu pengerjaan terbatas | Prioritaskan fitur wajib. |
| AI menghasilkan kode yang tidak sesuai | Review kode dan uji setiap tahap. |
| Kesalahan scoring | Siapkan test case untuk setiap kategori. |
| Tampilan mobile bermasalah | Uji beberapa ukuran viewport. |
| Data hilang setelah refresh | Diterima karena aplikasi tidak menggunakan penyimpanan permanen. |
| Hasil dianggap sebagai diagnosis | Tambahkan disclaimer pada halaman hasil. |

---

## 18. Final Deliverables

1. Source code aplikasi.
2. Repository GitHub.
3. Tautan demo publik dari Vercel.
4. Screenshot halaman kuis.
5. Screenshot formulir nama dan email.
6. Screenshot hasil kuis.
7. Prompt utama dan dokumentasi penggunaan AI.
8. Catatan testing dan refleksi singkat.

---

**End of PRD 3A**
