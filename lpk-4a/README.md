# LKP 4A: RESTful API Sederhana dengan Express

API CRUD sederhana dengan data in-memory (array), dibuat untuk mata kuliah
Pemrograman Berbasis Platform (Pertemuan 6).

- Nama: Rimawati
- NIM: 240511184

## Cara Menjalankan

```bash
npm install
npm run dev      # memakai nodemon (restart otomatis)
# atau
npm start        # memakai node
```

Server berjalan di `http://localhost:3000`.

> Data disimpan di memori. Setiap kali server dimulai ulang, data kembali ke
> data awal.

## Ringkasan Endpoint

| Method | Endpoint         | Fungsi             | Status sukses |
|--------|------------------|--------------------|---------------|
| GET    | `/api/items`     | Ambil semua item   | 200           |
| GET    | `/api/items/:id` | Ambil satu item    | 200           |
| POST   | `/api/items`     | Tambah item        | 201           |
| PUT    | `/api/items/:id` | Ubah item          | 200           |
| DELETE | `/api/items/:id` | Hapus item         | 200           |

## Format Data Item

```json
{ "id": 1, "nama": "Laptop", "harga": 8000000 }
```

## Detail Endpoint

### 1. GET /api/items

Respons `200 OK`:

```json
{
  "sukses": true,
  "data": [
    { "id": 1, "nama": "Laptop", "harga": 8000000 },
    { "id": 2, "nama": "Mouse", "harga": 150000 }
  ]
}
```

### 2. GET /api/items/:id

Respons `200 OK`:

```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 8000000 } }
```

Respons `404 Not Found` jika id tidak ada:

```json
{ "sukses": false, "pesan": "Item tidak ditemukan" }
```

### 3. POST /api/items

Header: `Content-Type: application/json`

Body:

```json
{ "nama": "Keyboard", "harga": 300000 }
```

Respons `201 Created`:

```json
{ "sukses": true, "data": { "id": 3, "nama": "Keyboard", "harga": 300000 } }
```

Respons `400 Bad Request` jika `nama` atau `harga` kosong, atau `harga` bukan
angka:

```json
{ "sukses": false, "pesan": "nama dan harga wajib diisi" }
```

### 4. PUT /api/items/:id

Header: `Content-Type: application/json`

Body (boleh sebagian field):

```json
{ "harga": 7500000 }
```

Respons `200 OK`:

```json
{ "sukses": true, "data": { "id": 1, "nama": "Laptop", "harga": 7500000 } }
```

Respons `404` jika id tidak ada, dan `400` jika `harga` tidak valid.

### 5. DELETE /api/items/:id

Respons `200 OK`:

```json
{ "sukses": true, "pesan": "Item berhasil dihapus" }
```

Respons `404` jika id tidak ada.

## Kode Status

| Kode | Makna                                   |
|------|-----------------------------------------|
| 200  | OK                                      |
| 201  | Created (setelah POST berhasil)         |
| 400  | Bad Request (input tidak valid)         |
| 404  | Not Found (item tidak ditemukan)        |

## Contoh dengan curl

```bash
curl http://localhost:3000/api/items
curl http://localhost:3000/api/items/1
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"nama":"Keyboard","harga":300000}'
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"harga":7500000}'
curl -X DELETE http://localhost:3000/api/items/2
```
