# 💰 Keuangan Pribadi

Aplikasi web untuk mencatat pemasukan dan pengeluaran pribadi. Data disimpan di browser (localStorage), jadi tidak perlu akun atau server.

🔗 **Demo:** https://fikrishiddiqy.github.io/keuangan-pribadi-react/

## Tampilan

|                               Mode terang                               |                              Mode gelap                               |
| :---------------------------------------------------------------------: | :-------------------------------------------------------------------: |
| <img src="docs/Terang-1.png" width="250" alt="Mode terang, tampilan 1"> | <img src="docs/Gelap-1.png" width="250" alt="Mode gelap, tampilan 1"> |
| <img src="docs/Terang-2.png" width="250" alt="Mode terang, tampilan 2"> | <img src="docs/Gelap-2.png" width="250" alt="Mode gelap, tampilan 2"> |

## Fitur

- Catat pemasukan dan pengeluaran, lengkap dengan kategori dan tanggal
- Ringkasan otomatis: total pemasukan, total pengeluaran, dan saldo
- Grafik pengeluaran per kategori
- Filter per bulan (atau lihat semua)
- Edit dan hapus transaksi
- Export dan import data (file JSON) untuk cadangan atau pindah perangkat
- Mode gelap, mengikuti pengaturan sistem atau dipilih manual
- Tampilan responsif, nyaman dipakai di HP

## Teknologi

- [React](https://react.dev/) (state dan komponen)
- [Vite](https://vite.dev/) (build tool)
- [Tailwind CSS](https://tailwindcss.com/) (styling)
- localStorage (penyimpanan data di browser)
- GitHub Actions dan GitHub Pages (deploy otomatis)

## Menjalankan di komputer sendiri

Butuh [Node.js](https://nodejs.org/) terpasang.

```bash
git clone https://github.com/fikrishiddiqy/keuangan-pribadi-react.git
cd keuangan-pribadi-react
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal. Karena aplikasi ini diterbitkan di sub-alamat GitHub Pages, alamat lokalnya berbentuk `http://localhost:5173/keuangan-pribadi-react/`.

Perintah lain:

```bash
npm run build     # membuat versi produksi di folder dist
npm run preview   # mencoba hasil build di komputer
```

## Struktur proyek

```
src/
├── App.jsx                     # state utama dan penyusun halaman
├── utils.js                    # fungsi bantu (format rupiah, tanggal hari ini)
└── components/
    ├── Header.jsx              # judul dan tombol tema
    ├── FilterBulan.jsx         # pemilih bulan
    ├── Ringkasan.jsx           # kartu pemasukan, pengeluaran, saldo
    ├── GrafikKategori.jsx      # grafik batang per kategori
    ├── FormTransaksi.jsx       # form tambah dan edit
    ├── DaftarTransaksi.jsx     # daftar, tombol edit dan hapus
    └── Backup.jsx              # export dan import JSON
```

## Format data

File export berisi transaksi, anggaran, dan dompet:

```json
{
  "versi": 3,
  "transaksi": [
    {
      "id": 1796275517395,
      "tipe": "pemasukan",
      "kategori": "Gaji",
      "dompet": "utama",
      "deskripsi": "Gaji bulanan",
      "jumlah": 2182954,
      "tanggal": "2026-11-20"
    },
    {
      "id": 1796275517396,
      "tipe": "transfer",
      "dompet": "utama",
      "dompetTujuan": "d1796275500000",
      "deskripsi": "Isi saldo DANA",
      "jumlah": 50000,
      "tanggal": "2026-11-21"
    }
  ],
  "anggaran": { "Makan": 1000000 },
  "dompet": [
    { "id": "utama", "nama": "Utama", "jenis": "Tunai", "saldoAwal": 0 },
    {
      "id": "d1796275500000",
      "nama": "DANA",
      "jenis": "Dompet digital",
      "saldoAwal": 100000
    }
  ]
}
```

File export versi lama (versi 1: hanya array transaksi, versi 2: tanpa dompet) tetap bisa diimpor.

## Catatan privasi

Semua data hanya tersimpan di browser kamu dan tidak dikirim ke server mana pun. Konsekuensinya, data hilang kalau data situs di browser dihapus. Gunakan tombol **Export** secara berkala untuk membuat cadangan.

## Riwayat proyek

Proyek ini awalnya dibuat dengan HTML, CSS, dan JavaScript biasa ([versi vanilla](https://github.com/fikrishiddiqy/Keuangan-pribadi)), lalu dimigrasikan ke React sebagai latihan memahami komponen, state, dan effect.

```

```
