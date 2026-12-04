# Panduan Menjalankan Project (langkah per langkah)

Panduan ini untuk menjalankan aplikasi kasir di **komputermu sendiri**.
Ikuti urutannya dari atas ke bawah. Tidak perlu paham semua detailnya —
cukup jalankan perintahnya.

## Struktur folder

```
Cashier_Database_Project/        <- folder utama (root repo)
├── frontend/                    <- tampilan kasir (HTML/JS)
├── cashier/                     <- backend API (NestJS) + database
│   └── prisma/                  <- skema & script database
└── Transaction-UNF.xlsx         <- (NANTI) taruh file Excel transaksimu DI SINI
```

> **Catatan soal file Excel:** file `Transaction-UNF.xlsx` **cukup diletakkan di
> folder utama ini** agar bisa dibaca importer. File itu **tidak perlu** dan
> **tidak boleh** di-push ke GitHub (sudah otomatis di-abaikan git). Data mentah
> tempatnya di database, bukan di repositori kode.

---

## Yang perlu disiapkan dulu

1. **Node.js** versi 22.12 atau lebih baru — cek dengan `node -v`.
2. **MySQL** atau **MariaDB** yang berjalan (lokal atau remote), dan sebuah
   database kosong bernama `Cashier` (atau nama lain, sesuaikan nanti).

---

## Langkah-langkah

Semua perintah dijalankan dari dalam folder `cashier/`:

```bash
cd cashier
```

### 1. Install dependency

```bash
npm install
```

### 2. Buat file konfigurasi `.env`

```bash
cp .env.example .env
```

Lalu buka `.env` dengan editor teks dan isi dua hal:

- **`DATABASE_URL`** — alamat database MySQL-mu, formatnya:
  ```
  DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/Cashier"
  ```
  Ganti `USER`, `PASSWORD`, dan `Cashier` sesuai database-mu.
- **`JWT_SECRET`** — nilai acak. Buat dengan perintah ini lalu tempel hasilnya:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"
  ```

### 3. Buat tabel di database

```bash
npx prisma db push
```

Ini membuat 5 tabel (Categories, MenuItems, Products, Receipts, ReceiptItems)
sesuai skema.

### 4. Isi data produk

```bash
npm run db:seed
```

Mengisi 96 produk dari `frontend/products.js` (beserta harga).

### 5. (Opsional) Import transaksi dari Excel

Hanya jika kamu punya file `Transaction-UNF.xlsx`:

1. Salin file itu ke **folder utama repo** (sejajar dengan `frontend/` dan
   `cashier/`), lihat diagram di atas.
2. Jalankan:
   ```bash
   npm run db:import-transactions
   ```
   Importer akan membaca file, lalu mengisi tabel `Receipts` dan `ReceiptItems`.

   Kalau file-nya ada di lokasi lain, berikan path-nya:
   ```bash
   npm run db:import-transactions -- "/path/ke/Transaction-UNF.xlsx"
   ```

> **Urutan penting:** jalankan langkah 4 (`db:seed`) **sebelum** langkah 5,
> supaya harga produk terisi dengan benar.

### 6. Jalankan API

```bash
npm run start
```

API berjalan di `http://localhost:3000`.

### 7. Buka tampilan kasir

Buka file `frontend/index.html` di browser (klik dua kali, atau buka lewat
menu File di browser). Halaman akan mengambil produk dari API yang sedang jalan.

---

## Cek cepat kalau sudah jalan

Buka di browser atau pakai `curl`:

- `http://localhost:3000/products` — daftar produk (harusnya banyak).
- `http://localhost:3000/categories` — daftar kategori.
- `http://localhost:3000/receipts` — daftar struk (kosong sampai ada transaksi).

Dokumentasi lengkap tiap endpoint ada di [`cashier/README.md`](cashier/README.md).

---

## Kalau ada error

Salin pesan error lengkapnya. Yang sering muncul:

- **"DATABASE_URL is not set"** — langkah 2 terlewat, atau `.env` belum berisi
  `DATABASE_URL`.
- **"Can't reach database server" / ECONNREFUSED** — MySQL belum jalan, atau
  `DATABASE_URL` salah (user/password/port/nama database).
- **"Excel file not found"** — langkah 5: file `Transaction-UNF.xlsx` belum ada
  di folder yang benar.
