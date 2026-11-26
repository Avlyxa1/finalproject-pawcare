# PawCare API

REST API manajemen klinik hewan (pawcare-api) — Final Project Study Club Backend Basic. API untuk mengelola data pemilik, hewan peliharaan, dan janji temu klinik hewan.

## Teknologi dan Dependencies

- Node.js 18+ (CommonJS, bukan ESM)
- Express 4 — framework web
- Mongoose 8 — ODM MongoDB
- dotenv — variabel lingkungan
- cors — Cross-Origin Resource Sharing
- morgan — logger HTTP
- nodemon (devDependency) — auto-restart saat development

## Langkah Instalasi dan Menjalankan

1. Clone repository
   ```bash
   git clone <url-repository>
   cd pawcare-api
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Salin contoh variabel lingkungan
   ```bash
   copy .env.example .env      (Windows)
   cp .env.example .env        (Linux/Mac)
   ```
   Isi `.env`:
   ```
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/pawcare
   ```

4. Pastikan MongoDB berjalan di `127.0.0.1:27017`, lalu jalankan seed data awal
   ```bash
   npm run seed
   ```

5. Jalankan server dalam mode development
   ```bash
   npm run dev
   ```
   Atau production:
   ```bash
   npm start
   ```

Server akan berjalan di `http://localhost:3000` dan prefix API di `http://localhost:3000/api`.

## Tabel Endpoint

Prefix: `/api`

| Method | URL | Fungsi | Query / Body |
|--------|-----|--------|--------------|
| GET | `/health` | Cek kesehatan server | — |
| GET | `/stats` | Statistik klinik | — |
| GET | `/owners` | Daftar pemilik | `?page`, `?limit`, `?sort`, `?search` |
| GET | `/owners/:id` | Detail pemilik | — |
| POST | `/owners` | Buat pemilik | `name`, `phone`, `email`, `address` |
| PUT | `/owners/:id` | Ubah pemilik | `name`, `phone`, `email`, `address` |
| DELETE | `/owners/:id` | Hapus pemilik | — |
| GET | `/pets` | Daftar hewan | `?page`, `?limit`, `?sort`, `?search`, `?species`, `?owner` |
| GET | `/pets/:id` | Detail hewan | — |
| POST | `/pets` | Buat hewan | `name`, `species`, `breed`, `age`, `gender`, `owner` |
| PUT | `/pets/:id` | Ubah hewan | `name`, `species`, `breed`, `age`, `gender`, `owner` |
| DELETE | `/pets/:id` | Hapus hewan | — |
| GET | `/appointments` | Daftar janji temu | `?page`, `?limit`, `?sort`, `?status`, `?pet`, `?date` |
| GET | `/appointments/:id` | Detail janji temu | — |
| POST | `/appointments` | Buat janji temu | `pet`, `date`, `doctor`, `complaint`, `status`, `notes` |
| PUT | `/appointments/:id` | Ubah janji temu | `pet`, `date`, `doctor`, `complaint`, `status`, `notes` |
| DELETE | `/appointments/:id` | Hapus janji temu | — |

## Format Response

Sukses:
```json
{ "success": true, "data": { ... }, "meta": { ... }, "message": "..." }
```
Error:
```json
{ "success": false, "message": "..." }
```

Kode status: `GET/PUT/DELETE = 200`, `POST = 201`, input salah `400`, tidak ditemukan `404`, konflik `409`, server `500`. DELETE sukses mengembalikan `data: null` dengan pesan.

Contoh sukses (POST /owners, 201):
```json
{ "success": true, "data": { "_id": "...", "name": "Budi Santoso", "phone": "081234567890", "email": "budi@example.com", "address": "Jl. Melati No. 1, Jakarta", "createdAt": "...", "updatedAt": "..." }, "message": "Owner berhasil dibuat" }
```

Contoh error (400):
```json
{ "success": false, "message": "Format email tidak valid" }
```

Contoh error (404):
```json
{ "success": false, "message": "Owner tidak ditemukan" }
```

Contoh error (409):
```json
{ "success": false, "message": "Email sudah terdaftar" }
```

## Cara Uji di Postman

1. Impor file `postman/PawCare.postman_collection.json` ke Postman.
2. Pastikan variabel koleksi `baseUrl` bernilai `http://localhost:3000/api`.
3. Jalankan koleksi melalui **Collection Runner** dengan urutan yang telah disusun:
   - Buat owner → buat pet → buat appointment (`_id` disimpan ke variabel `ownerId`, `petId`, `appointmentId` via test script).
   - Semua GET (termasuk setiap query parameter).
   - PUT.
   - Kasus error (id tidak valid 400, id tak ada 404, email duplikat 409, validasi gagal 400, hapus owner yang punya pet 409).
   - DELETE appointment → pet → owner.
4. Setiap request memiliki satu test: `pm.response.to.have.status(kode yang diharapkan)`.

Pastikan server (`npm run dev`) dan MongoDB sudah berjalan sebelum menjalankan Collection Runner.
