# PawCare API

Sistem manajemen klinik hewan (pawcare-api) — Final Project Study Club Backend Basic. Terdapat **backend REST API** (Node.js + Express + Mongoose) dan **frontend** (React + TypeScript + Vite) yang saling terhubung.

## Struktur Project

```
pawcare-api/                 <- Backend (Express + Mongoose)
├── server.js                -> Entry point: connect DB lalu listen
├── .env / .env.example      -> Variabel lingkungan (PORT, MONGODB_URI)
├── .gitignore
├── package.json
├── README.md
├── postman/
│   └── PawCare.postman_collection.json
└── src/
    ├── app.js
    ├── config/db.js
    ├── models/
    ├── controllers/
    ├── routes/
    ├── middlewares/
    ├── utils/
    └── seed/

frontend/                    <- Frontend (React + TypeScript + Vite)
├── package.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── types.ts
    ├── lib/api.ts
    ├── lib/mock.ts
    ├── pages/
    └── components/
```

---

## Teknologi dan Dependencies

### Backend
- Node.js 18+ (CommonJS, bukan ESM)
- Express 4 — framework web
- Mongoose 8 — ODM MongoDB
- dotenv — variabel lingkungan
- cors — Cross-Origin Resource Sharing
- morgan — logger HTTP
- nodemon (devDependency) — auto-restart saat development

### Frontend
- React 19 + TypeScript + Vite
- React Router DOM
- Tailwind CSS
- Shadcn/ui (Radix UI)
- Sonner (toast)
- Recharts (grafik statistik)
- Lucide React (ikon)

---

## Langkah Instalasi dan Menjalankan (Backend sampai Frontend)

### Prasyarat
- **Node.js 18+** (sudah terpasang)
- **MongoDB Community Server** berjalan di `127.0.0.1:27017`

### 1. Clone repository
```powershell
git clone <url-repository>
cd pawcare-api
```

### 2. Jalankan Backend

#### a. Install dependensi backend
```powershell
npm install
```

#### b. Siapkan file environment
```powershell
copy .env.example .env      # Windows
cp .env.example .env        # Linux/Mac
```
Isi `.env`:
```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/pawcare
```

#### c. Pastikan MongoDB berjalan
Buka PowerShell (bisa di terminal terpisah), jalankan:
```powershell
"C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe" --dbpath C:\data\db
```
Biarkan jendela ini tetap buka.

#### d. Jalankan seed data awal
```powershell
npm run seed
```
Output yang diharapkan:
```
5 owner berhasil ditambahkan
10 pet berhasil ditambahkan
10 appointment berhasil ditambahkan
Seed selesai
```

#### e. Jalankan server backend
Mode development (auto restart):
```powershell
npm run dev
```
Atau production:
```powershell
npm start
```

Server backend akan berjalan di: `http://localhost:3000`  
Prefix API: `http://localhost:3000/api`

Verifikasi dengan membuka di browser:
```
http://localhost:3000/api/health
```
Harus menampilkan: `{"success":true,"data":{"status":"ok"}}`

---

### 3. Jalankan Frontend

Buka PowerShell **baru**, masuk ke folder frontend:

```powershell
cd "C:\Users\asus\Tugas\Side Projects\TSC\pawcare\frontend"
npm install
```

#### a. Konfigurasi variabel lingkungan frontend
Buat file `.env` di dalam folder `frontend/`:
```
VITE_API_URL=http://localhost:3000/api
```

Jika tidak membuat file `.env`, frontend akan otomatis menggunakan default `http://localhost:3000/api`.

#### b. Jalankan frontend
```powershell
npm run dev
```

Frontend akan berjalan (biasanya di `http://localhost:5173` atau port yang tersedia). Buka di browser:
```
http://localhost:5173
```

---

### 4. Menjalankan Keduanya Secara Bersamaan

Anda membutuhkan **3 terminal PowerShell**:

| Terminal | Perintah | Fungsi |
|----------|----------|--------|
| Terminal 1 | `"C:\Program Files\MongoDB\Server\9.0\bin\mongod.exe" --dbpath C:\data\db` | Menjalankan database MongoDB |
| Terminal 2 | `cd pawcare-api && npm run dev` | Menjalankan backend API (port 3000) |
| Terminal 3 | `cd pawcare-api/frontend && npm run dev` | Menjalankan frontend UI (port 5173) |

---

## Mode Demo (Frontend tanpa Backend)

Jika backend tidak dapat dihubungi, frontend akan otomatis beralih ke **Mode Demo** menggunakan data mock (`src/lib/mock.ts`). Aplikasi tetap bisa digunakan untuk mencoba fitur UI, tetapi data tidak tersimpan ke database sebenarnya.

Untuk menggunakan data asli, pastikan backend (`npm run dev`) sudah berjalan di `http://localhost:3000`.

---

## Tabel Endpoint API (Backend)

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

---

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

---

## Cara Uji di Postman

1. Impor file `postman/PawCare.postman_collection.json` ke Postman.
2. Pastikan variabel koleksi `baseUrl` bernilai `http://localhost:3000/api`.
3. Jalankan melalui **Collection Runner** dengan urutan:
   - Buat owner → buat pet → buat appointment (`_id` disimpan ke variabel `ownerId`, `petId`, `appointmentId` via test script).
   - Semua GET (termasuk query parameter).
   - PUT.
   - Kasus error (id tidak valid 400, id tak ada 404, email duplikat 409, validasi gagal 400, hapus owner yang punya pet 409).
   - DELETE appointment → pet → owner.
4. Setiap request memiliki satu test: `pm.response.to.have.status(kode yang diharapkan)`.

Pastikan server backend (`npm run dev`) dan MongoDB sudah berjalan sebelum menjalankan Collection Runner.

---

## Cara Uji dengan curl

```powershell
# Health check
curl http://localhost:3000/api/health

# Stats
curl http://localhost:3000/api/stats

# GET all owners
curl http://localhost:3000/api/owners

# GET all pets
curl http://localhost:3000/api/pets

# GET all appointments
curl http://localhost:3000/api/appointments

# POST owner baru
curl -X POST http://localhost:3000/api/owners -H "Content-Type: application/json" -d "{\"name\":\"Test Owner\",\"phone\":\"081234567899\",\"email\":\"test@example.com\",\"address\":\"Jl. Test\"}"
```

---

## Catatan Penting

- Folder `frontend/` tidak ikut ter-commit ke git (sudah di `.gitignore`) karena merupakan project terpisah.
- Pastikan MongoDB sudah nyala sebelum menjalankan `npm run seed` dan `npm run dev` pada backend.
- Frontend berkomunikasi ke backend melalui `VITE_API_URL` (default: `http://localhost:3000/api`).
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
