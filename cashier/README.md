# Cashier API

Backend kasir (point-of-sale) berbasis **NestJS + Prisma (MySQL/MariaDB)**.
Menyediakan data produk & kategori untuk frontend, dan menyimpan transaksi
(struk) ke database.

Fokus project ini ada pada **desain database dan API-nya**, bukan tampilan web.
Frontend statis di `../frontend` sengaja dibuat sederhana.

---

## Daftar isi

- [Arsitektur singkat](#arsitektur-singkat)
- [Skema database](#skema-database)
- [Menjalankan secara lokal](#menjalankan-secara-lokal)
- [API endpoints](#api-endpoints)
  - [GET /products](#get-products)
  - [GET /categories](#get-categories)
  - [POST /receipts](#post-receipts)
  - [GET /receipts](#get-receipts)
  - [GET /receipts/:receiptNumber](#get-receiptsreceiptnumber)

---

## Arsitektur singkat

```
frontend/ (HTML + JS statis)
      │  fetch
      ▼
NestJS API (cashier/)
      │  Prisma Client + driver adapter MariaDB
      ▼
MySQL / MariaDB
```

- `PrismaService` (global) membungkus `PrismaClient` dan membuka koneksi lewat
  driver adapter MariaDB saat modul start.
- Tiap domain punya modulnya sendiri: `products`, `categories`, `receipts`.
- Validasi input `POST /receipts` memakai **Zod** lewat `@Body({ schema })`
  (fitur native NestJS 12 untuk Standard Schema).

---

## Skema database

Lima tabel, didefinisikan di [`prisma/schema.prisma`](prisma/schema.prisma).
Nama tabel/kolom di DB memakai PascalCase (lewat `@map`), sementara model Prisma
memakai camelCase.

| Tabel          | Kolom kunci                                                        | Keterangan                                                                 |
| -------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `Categories`   | `CategoryId` (PK), `CategoryName` (unik)                           | Kategori menu, mis. Coffee, Tea, Snacks.                                    |
| `MenuItems`    | `MenuId` (PK), `ProductName` (unik), `CategoryId` (FK)            | Satu nama menu, mis. "Americano". Satu menu bisa punya banyak varian.      |
| `Products`     | `ProductId` (PK), `MenuId` (FK), `Variant`, `Price`               | Varian konkret yang dijual (mis. "Americano / Hot Arabica") beserta harga. |
| `Receipts`     | `ReceiptNumber` (PK), `Outlet`, `TransDate`, `TransTime`, ...      | Satu transaksi/struk.                                                      |
| `ReceiptItems` | `(ReceiptNumber, ProductId)` (PK gabungan), `Price`, `NetSales`, `Tax`, ... | Baris item dalam sebuah struk (`Price` = harga satuan saat transaksi).      |

Relasi: `Category 1—N MenuItem 1—N Product 1—N ReceiptItem N—1 Receipt`.

Constraint penting:

- `MenuItems.ProductName` unik, dan `Products(MenuId, Variant)` unik — mencegah
  duplikat varian untuk satu menu.
- `ReceiptItems` memakai primary key gabungan `(ReceiptNumber, ProductId)`,
  sehingga satu produk muncul paling banyak sekali per struk (kuantitas
  dikalikan ke `NetSales`/`Tax`/`TotalAmount`).

### Catatan Prisma 7

Prisma 7 memakai **query compiler** + **driver adapter**, jadi:

- `datasource` di schema tidak lagi memuat `url`. Connection string dibaca dari
  `DATABASE_URL` lewat [`prisma.config.ts`](prisma.config.ts).
- `PrismaService` membuat `PrismaClient` dengan `new PrismaMariaDb(DATABASE_URL)`.

---

## Menjalankan secara lokal

Butuh: Node.js 22.12+ (NestJS 12 ESM memakai `require(esm)`) dan MySQL/MariaDB.

```bash
# 1. Install dependency
npm install

# 2. Siapkan environment
cp .env.example .env
#   Edit .env: isi DATABASE_URL ke database MySQL kamu, dan JWT_SECRET acak.
#   JWT_SECRET acak: node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"

# 3. Buat tabel di database sesuai schema
npx prisma db push

# 4. Isi data awal (96 produk, dari frontend/products.js)
npm run db:seed

# 5. (Opsional) Import transaksi historis dari Excel
#    Letakkan Transaction-UNF.xlsx di root repo (sejajar dengan frontend/),
#    atau berikan path-nya sebagai argumen.
npm run db:import-transactions
#    atau: npm run db:import-transactions -- /path/ke/Transaction-UNF.xlsx

# 6. Jalankan API
npm run start        # atau: npm run start:dev (watch mode)
```

### Import transaksi historis (Transaction-UNF.xlsx)

File `Transaction-UNF.xlsx` adalah data transaksi **unnormalized**: satu baris =
satu item transaksi, dengan kolom produk ikut menempel. Importer
[`prisma/import-transactions.ts`](prisma/import-transactions.ts) memecahnya ke
tabel ternormalisasi:

- Kolom file: `ReceiptNumber, Outlet, Date, Time, NetSales, Tax, TotalAmount,
  PaymentMethod, UseLoyaltyCard, ProductId, ProductName, Variant, Category,
  Description`.
- Baris dikelompokkan per `ReceiptNumber` → satu `Receipt` + banyak `ReceiptItem`.
- `Category`, `MenuItem`, dan `Product` di-`upsert` (aman digabung dengan `db:seed`).
- `Variant` bernilai `"None"` / `"-"` / kosong diperlakukan sebagai `NULL`.
- **`NetSales`, `Tax`, `TotalAmount` diambil apa adanya dari file** — ini data
  historis yang sudah terjadi, jadi tidak dihitung ulang (berbeda dengan
  `POST /receipts` yang menghitung sendiri untuk transaksi baru).
- Idempoten: struk yang `ReceiptNumber`-nya sudah ada akan dilewati, jadi aman
  dijalankan ulang.

Jalankan dengan `npm run db:import-transactions` (lihat langkah 5 di atas).

API berjalan di `http://localhost:3000` (ubah lewat `PORT`).

Frontend: buka `../frontend/index.html` di browser. Secara default ia memanggil
`http://localhost:3000`; kalau API tidak tersedia, ia jatuh kembali ke data
produk lokal di `products.js`.

### Perintah lain

| Perintah           | Fungsi                               |
| ------------------ | ------------------------------------ |
| `npm run build`    | Compile ke `dist/`.                  |
| `npm test`         | Unit test (Jest).                    |
| `npm run lint`     | Lint (oxlint).                       |
| `npm run db:seed`  | Seed database dari `products.js`.    |
| `npm run db:import-transactions` | Import transaksi dari `Transaction-UNF.xlsx`. |

---

## API endpoints

Base URL: `http://localhost:3000`. Semua response berformat JSON. CORS aktif.

### GET /products

Daftar semua produk, sudah diratakan ke bentuk yang dipakai frontend.

**Response `200`**

```json
[
  {
    "id": 4,
    "name": "Americano",
    "variant": "Hot Houseblend",
    "category": "Coffee",
    "price": 20000,
    "desc": "Minuman kopi hitam ..."
  }
]
```

`variant` bernilai `"-"` jika produk tidak punya varian. `price` berupa angka
(rupiah penuh, bukan string).

---

### GET /categories

Daftar kategori.

**Response `200`**

```json
[
  { "id": 1, "name": "Add on" },
  { "id": 3, "name": "Coffee" }
]
```

---

### POST /receipts

Membuat transaksi baru. Pajak (10%) dan total **dihitung ulang di server** dari
harga produk di database — nilai uang yang dikirim client diabaikan.

**Request body**

```json
{
  "outlet": "WEB",
  "paymentMethod": "CASH",
  "useLoyaltyCard": false,
  "items": [
    { "productId": 4, "quantity": 2 },
    { "productId": 93, "quantity": 1 }
  ]
}
```

| Field            | Tipe    | Aturan                                   |
| ---------------- | ------- | ---------------------------------------- |
| `outlet`         | string  | 1–10 karakter.                           |
| `paymentMethod`  | string  | 1–20 karakter (mis. `CASH`, `QRIS`).     |
| `useLoyaltyCard` | boolean | opsional, default `false`.               |
| `items`          | array   | minimal 1 item.                          |
| `items[].productId` | int  | > 0, harus ada di tabel `Products`.      |
| `items[].quantity`  | int  | > 0.                                     |

Item dengan `productId` yang sama digabung otomatis.

**Response `201`**

```json
{
  "receiptNumber": "R-20261204-143501-482",
  "outlet": "WEB",
  "paymentMethod": "CASH",
  "useLoyaltyCard": false,
  "total": 74800,
  "items": [
    { "productId": 4, "price": 20000, "netSales": 40000, "tax": 4000, "totalAmount": 44000 },
    { "productId": 93, "price": 28000, "netSales": 28000, "tax": 2800, "totalAmount": 30800 }
  ]
}
```

`price` adalah harga satuan produk; `netSales` = `price` × kuantitas.
Receipt dan semua item-nya ditulis dalam satu transaksi database (`$transaction`).

**Error**

- `400` — body tidak valid (Zod) atau ada `productId` yang tidak dikenal.

---

### GET /receipts

Daftar struk, terbaru lebih dulu, dengan jumlah item dan total.

**Response `200`**

```json
[
  {
    "receiptNumber": "R-20261204-143501-482",
    "outlet": "WEB",
    "transDate": "2026-12-04T00:00:00.000Z",
    "transTime": "1970-01-01T14:35:01.000Z",
    "paymentMethod": "CASH",
    "useLoyaltyCard": false,
    "itemCount": 2,
    "total": 74800
  }
]
```

---

### GET /receipts/:receiptNumber

Detail satu struk beserta item-nya (termasuk nama produk & varian).

**Response `200`**

```json
{
  "receiptNumber": "R-20261204-143501-482",
  "outlet": "WEB",
  "transDate": "2026-12-04T00:00:00.000Z",
  "transTime": "1970-01-01T14:35:01.000Z",
  "paymentMethod": "CASH",
  "useLoyaltyCard": false,
  "total": 74800,
  "items": [
    {
      "productId": 4,
      "productName": "Americano",
      "variant": "Hot Houseblend",
      "price": 20000,
      "netSales": 40000,
      "tax": 4000,
      "totalAmount": 44000
    }
  ]
}
```

**Error**

- `404` — nomor struk tidak ditemukan.
