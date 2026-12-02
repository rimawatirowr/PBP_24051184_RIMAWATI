# LKP 4B: Integrasi API dengan MongoDB Atlas

REST API CRUD dengan Express dan Mongoose. Data disimpan permanen di MongoDB Atlas.

- Nama: Rimawati
- NIM: 240511184

## Menjalankan

1. Pasang dependensi: `npm install`
2. Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` dengan connection
   string dari MongoDB Atlas. **Jangan commit file `.env`.**
3. Jalankan: `npm run dev` (nodemon) atau `npm start`

Server berjalan di `http://localhost:3000`.

## Model Item

| Field      | Tipe   | Aturan                          |
|------------|--------|---------------------------------|
| nama       | String | wajib diisi                     |
| harga      | Number | wajib diisi, tidak boleh negatif|
| kategori   | String | default `"umum"`                |
| _id        | ObjectId | dibuat otomatis oleh MongoDB  |
| createdAt, updatedAt | Date | otomatis (timestamps) |

## Endpoint

| Method | Endpoint         | Fungsi            | Status sukses |
|--------|------------------|-------------------|---------------|
| GET    | `/api/items`     | Semua item (terbaru dulu) | 200   |
| GET    | `/api/items/:id` | Satu item         | 200           |
| POST   | `/api/items`     | Tambah item       | 201           |
| PUT    | `/api/items/:id` | Ubah item         | 200           |
| DELETE | `/api/items/:id` | Hapus item        | 200           |

Kode galat: `400` (input atau ID tidak valid), `404` (data tidak ditemukan),
`500` (galat server).

## Contoh

POST `/api/items`

```json
{ "nama": "Keyboard", "harga": 300000, "kategori": "aksesoris" }
```

Respons `201`:

```json
{
  "sukses": true,
  "data": {
    "_id": "…",
    "nama": "Keyboard",
    "harga": 300000,
    "kategori": "aksesoris",
    "createdAt": "…",
    "updatedAt": "…"
  }
}
```

## Pemecahan Masalah

| Pesan | Penyebab dan solusi |
|-------|---------------------|
| `bad auth` / `Authentication failed` | Username atau password di connection string salah. Password dengan karakter khusus harus di-URL-encode. |
| `Could not connect ... IP ... whitelist` | Tambahkan IP di Network Access Atlas (`0.0.0.0/0` hanya untuk pengembangan). |
| `querySrv ECONNREFUSED` | Jaringan memblokir DNS SRV. Coba jaringan lain (misalnya hotspot ponsel) atau DNS 8.8.8.8. |
| `MONGODB_URI belum diatur` | File `.env` belum dibuat atau namanya salah. |
