# Menjalankan dengan XAMPP (Windows)

Panduan khusus kalau database-mu pakai **XAMPP**. XAMPP sudah memuat MariaDB
(kompatibel MySQL), jadi tidak perlu install database terpisah.

Ikuti urutannya dari atas ke bawah.

---

## 1. Nyalakan MySQL di XAMPP

1. Buka **XAMPP Control Panel**.
2. Pada baris **MySQL**, klik **Start**. Pastikan berubah hijau / tulisannya
   "Running".
   - Kalau gagal start, biasanya port 3306 dipakai aplikasi lain. Tutup aplikasi
     itu, atau ubah port MySQL di XAMPP (lalu sesuaikan port di `.env` nanti).

## 2. Buat database kosong bernama `Cashier`

1. Di XAMPP Control Panel, baris MySQL, klik **Admin** (membuka phpMyAdmin di
   browser), atau buka http://localhost/phpmyadmin.
2. Klik tab **Databases**.
3. Di kolom "Create database", ketik **`Cashier`**, lalu klik **Create**.

> Tabel-tabelnya belum perlu dibuat manual — nanti dibuat otomatis oleh
> `prisma db push` di langkah 5.

## 3. Buat file `.env`

Dari folder `cashier/`, di terminal:

```powershell
copy .env.example .env
```

Buka file `.env` yang baru dibuat, lalu ubah baris `DATABASE_URL` menjadi
(ini nilai default XAMPP: user `root`, tanpa password):

```
DATABASE_URL="mysql://root:@localhost:3306/Cashier"
```

- Perhatikan: setelah `root:` **langsung** `@` (tidak ada password), karena
  XAMPP default-nya tanpa password.
- Kalau kamu pernah memberi password ke MySQL XAMPP, tulis:
  `mysql://root:PASSWORDMU@localhost:3306/Cashier`
- Kalau port MySQL-mu bukan 3306, ganti angka `3306` sesuai port-mu.

Untuk `JWT_SECRET`, isi nilai acak apa saja (boleh asal untuk tugas), misalnya:
```
JWT_SECRET="rahasia-tugas-123"
```

## 4. Install dependency (sekali saja)

Dari folder `cashier/`:

```powershell
npm install
```

## 5. Buat tabel di database

```powershell
npx prisma db push
```

Kalau berhasil, kamu akan lihat pesan seperti "Your database is now in sync".
Cek di phpMyAdmin: database `Cashier` sekarang berisi 5 tabel.

## 6. Isi data produk

```powershell
npm run db:seed
```

Mengisi 96 produk dari `frontend/products.js`.

## 7. (Opsional) Import transaksi dari Excel

Hanya kalau kamu punya `Transaction-UNF.xlsx`:
1. Letakkan file itu di folder utama repo (sejajar dengan `frontend/` dan
   `cashier/`).
2. Jalankan:
   ```powershell
   npm run db:import-transactions
   ```

## 8. Jalankan server

```powershell
npm run start:dev
```

Kalau berhasil, muncul log `Nest application successfully started` dan server
berjalan di http://localhost:3000.

## 9. Cek berhasil

Buka di browser:
- http://localhost:3000/products → harus muncul daftar produk (JSON).
- http://localhost:3000/categories → daftar kategori.

Lalu buka `frontend/index.html` untuk memakai tampilan kasirnya.

---

## Kalau muncul error

Salin pesan error lengkapnya. Yang umum di XAMPP:

- **`DATABASE_URL is not set`** → file `.env` belum ada, atau kamu menjalankan
  perintah bukan dari dalam folder `cashier/`.
- **`Can't reach database server at localhost:3306` / `P1001`** → MySQL di XAMPP
  belum di-Start (ulangi langkah 1), atau port salah.
- **`Unknown database 'Cashier'`** → database belum dibuat (ulangi langkah 2),
  atau nama di `DATABASE_URL` beda dengan yang kamu buat di phpMyAdmin.
- **`Access denied for user 'root'`** → password di `DATABASE_URL` tidak cocok.
  XAMPP default tanpa password, jadi bagian setelah `root:` harus kosong.
