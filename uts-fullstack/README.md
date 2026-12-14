# Katalog Buku (UTS Proyek Web Full-Stack)

Aplikasi web full-stack sederhana untuk mengelola data buku dengan operasi CRUD.

**Nama:** Rimawati
**NIM:** 240511184

## Teknologi

- Front-end: React (Vite) + Axios
- Back-end: Node.js, Express, Mongoose
- Database: MongoDB Atlas

## Fitur

- Create: menambah buku
- Read: menampilkan daftar buku
- Update: mengubah data buku
- Delete: menghapus buku
- Tampilan responsif (HP, tablet, desktop)

## Struktur Folder

```
uts-fullstack/
├── backend/    (API Express + MongoDB)
└── frontend/   (aplikasi React)
```

## Cara Install dan Menjalankan

Prasyarat: Node.js dan akun MongoDB Atlas.

### 1. Back-end

```bash
cd backend
npm install
```

Buat file `.env` di folder `backend` (contoh ada di `.env.example`):

```
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/bukudb?retryWrites=true&w=majority
```

Jalankan server:

```bash
npm run dev
```

Server berjalan di http://localhost:5000

### 2. Front-end

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173 di browser. Pastikan back-end sudah berjalan.

## Endpoint API

| Method | Endpoint         | Fungsi          |
|--------|------------------|-----------------|
| GET    | /api/books       | Ambil semua buku |
| GET    | /api/books/:id   | Ambil satu buku  |
| POST   | /api/books       | Tambah buku      |
| PUT    | /api/books/:id   | Ubah buku        |
| DELETE | /api/books/:id   | Hapus buku       |