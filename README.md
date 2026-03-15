# SIKAMURI — Sistem Keterlambatan Murid

Sistem informasi berbasis web untuk pencatatan dan monitoring keterlambatan siswa secara real-time. Aplikasi ini dirancang untuk mempercepat proses presensi siswa yang terlambat tanpa menyebabkan antrean panjang di meja piket, sekaligus memberikan dashboard komprehensif bagi guru dan manajemen sekolah.

## Fitur Utama

Aplikasi ini dibagi menjadi 2 antarmuka (interface) utama:

### 1. Kiosk Mode (Sisi Siswa)
Didesain minimalis dan cepat (*frictionless UX*) khusus untuk layar sentuh di area strategis.
* **Input NIM Cepat:** Menggunakan numpad visual besar.
* **Pemilihan Alasan Cepat:** Tombol cepat berdasar alasan umum (Bangun Kesiangan, Transportasi, Hujan, Ban Bocor) + opsi *custom* "Lainnya".
* **Auto-Print Slip:** Feedback visual dan otomatis mencetak slip izin masuk kelas ke printer thermal.
* **Auto-Reset:** Mengembalikan ke halaman awal setelah slip tercetak.

### 2. Dashboard Guru/Admin (Sisi Manajemen)
Panel manajemen dan analitik data keterlambatan.
* **Statistik Real-time:** Overview tren keterlambatan, rata-rata durasi, dan *top offenders*.
* **Log Keterlambatan Lengkap:** Tabel histori dengan fitur filtering berdasarkan rentang tanggal dan kelas.
* **Manajemen Master Data Siswa:** Tabel CRUD data siswa yang mendukung import/export.
* **Notifikasi & Flags:** *Highlight* visual untuk siswa yang telah melewati ambang batas toleransi bulanan (misal: >3 kali).
* **Pengaturan Sistem:** Konfigurasi dinamis untuk jam toleransi masuk (misal: 07.15 WIB) dan konfigurasi koneksi printer jaringan.

## Tech Stack 💻

* **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Language:** TypeScript
* **Icons:** Material Symbols Outlined
* **Fonts:** Lexend (Google Fonts)
* **Database (Planned):** MongoDB dengan Mongoose OM

## Struktur Direktori

```text
sikamuri-keterlambatan/
├── app/
│   ├── globals.css              # Global styling & design tokens
│   ├── layout.tsx               # Root layout config (Font, Metadata)
│   ├── page.tsx                 # Landing Page (Pilihan Mode)
│   ├── kiosk/                   # 🎓 Modul Kiosk Siswa
│   │   ├── page.tsx             # Halaman 1: Input NIM
│   │   ├── reason/page.tsx      # Halaman 2: Pilih Alasan
│   │   └── success/page.tsx     # Halaman 3: Cetak Slip & Countdown
│   ├── login/                   # 🔒 Modul Autentikasi Admin
│   │   └── page.tsx             # Halaman Login
│   └── dashboard/               # 👨‍🏫 Modul Dashboard Guru
│       ├── layout.tsx           # Dashboard Shell (Sidebar, TopNav)
│       ├── page.tsx             # Overview / Statistics
│       ├── logs/page.tsx        # Tabel Histori Keterlambatan
│       ├── students/page.tsx    # Manajemen Data Siswa
│       └── settings/page.tsx    # Konfigurasi Sistem
```

## Cara Menjalankan Project (Development)

1. Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi >= 18 disarankan).
2. Clone atau masuk ke direktori proyek ini:
   ```bash
   cd sikamuri-keterlambatan
   ```
3. Instal semua dependensi:
   ```bash
   npm install
   ```
4. Jalankan *development server*:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di browser web Anda.

## Desain UI/UX
* **Primary Color:** `#1c74e9` (Biru Edukasi)
* **Background:** Clean Light Gray (`#f6f7f8`)
* **Aksesibilitas:** Kontras warna disesuaikan (*WCAG compliant*) dan ukuran teks besar untuk mode kiosk.

## Status Pengembangan
- [x] Slicing UI dan Layouting (Static Frontend)
- [ ] Integrasi Database (MongoDB)
- [ ] Role Based Authentication (NextAuth)
- [ ] Pengembangan API Routes / Server Actions
- [ ] Integrasi perangkat keras eksternal (Thermal Printer API Localhost)
