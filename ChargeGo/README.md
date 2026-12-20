# ChargeGo

**Identitas:** Muhamad Toni Kurniawan  
**NIM:** 103022400093

Aplikasi pencarian lokasi stasiun pengisian kendaraan listrik (EV charger). Pengguna dapat mendaftar/login, melihat lokasi charger, mencari dan memfilter charger berdasarkan tipe/ketersediaan, serta mengelola data charger setelah login.

## Tech stack
- Frontend: React + Vite + TypeScript + Vitest
- Backend: NestJS 10, REST API, JWT, bcrypt, Helmet, rate limiting
- Database: PostgreSQL + Prisma ORM

## Fitur
- Registrasi dan login dengan password bcrypt dan JWT.
- Endpoint charger privat dengan `Authorization: Bearer <token>`.
- CRUD stasiun charger: tambah, lihat, ubah, hapus.
- Filter berdasarkan nama/lokasi, tipe konektor, dan status.
- UI responsif desktop/mobile.
- Validasi DTO backend dan validasi form frontend.
- Unit test fungsi murni (Vitest), debounce pencarian, `useMemo`, pagination, dan lazy loading gambar.
- Helmet dan pembatasan percobaan login.

## Persiapan
1. Install Node.js 20+, PostgreSQL, dan npm.
2. Buat database PostgreSQL, misalnya `chargego`.
3. Salin `backend/.env.example` menjadi `backend/.env`, lalu sesuaikan `DATABASE_URL` dan `JWT_SECRET`.
4. Jalankan backend:
   ```bash
   cd backend
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run start:dev
   ```
   API berjalan di `http://localhost:3000/api`.
5. Jalankan frontend pada terminal lain:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Buka URL Vite yang ditampilkan (umumnya `http://localhost:5173`).

## Akun dan penggunaan
- Daftar akun melalui tombol **Daftar** di halaman.
- Login, kemudian tambahkan data charger dari tombol **Tambah charger**.
- Data awal tidak otomatis di-seed; tambahkan stasiun sendiri setelah login.
- Token disimpan pada `localStorage` untuk demo pembelajaran. Untuk produksi, pertimbangkan cookie HttpOnly + strategi CSRF.

## API
Base URL: `http://localhost:3000/api`

| Method | Endpoint | Auth | Keterangan |
|---|---|---:|---|
| POST | `/auth/register` | Tidak | Registrasi |
| POST | `/auth/login` | Tidak | Login, menghasilkan `accessToken` |
| GET | `/stations` | Ya | Daftar + query `search`, `connectorType`, `availability`, `page`, `limit` |
| GET | `/stations/:id` | Ya | Detail charger |
| POST | `/stations` | Ya | Tambah charger |
| PATCH | `/stations/:id` | Ya | Ubah charger |
| DELETE | `/stations/:id` | Ya | Hapus charger |

## Contoh payload charger
```json
{
  "name": "ChargeGo Sudirman",
  "address": "Jl. Jenderal Sudirman, Jakarta",
  "latitude": -6.2088,
  "longitude": 106.8456,
  "connectorType": "CCS2",
  "powerKw": 50,
  "availablePorts": 2,
  "totalPorts": 4,
  "isAvailable": true,
  "pricePerKwh": 2500
}
```

## Testing
```bash
cd frontend
npm install
npm test
```
Tiga fungsi utilitas yang diuji: validasi form charger, filter charger, dan format status. Setiap fungsi memiliki minimal tiga test (normal dan edge case).

## Bukti tugas / screenshot
Folder `docs/screenshots/` disiapkan untuk menaruh screenshot milik sendiri:
- hasil REST Client (GET, POST, PATCH, DELETE)
- response login berisi accessToken
- request privat dengan Authorization Bearer
- response 401 tanpa token
- tabel users yang memperlihatkan password hash
- security headers / rate limit
- hasil Vitest
- Lighthouse sebelum dan sesudah optimisasi
- tampilan desktop dan mobile

Skor Lighthouse dan screenshot sengaja tidak dibuat-buat. Jalankan aplikasi di perangkat Anda, ambil hasil aktual, lalu simpan di folder tersebut.

## Catatan keamanan
- Password di-hash menggunakan bcrypt, tidak disimpan plaintext.
- JWT Guard melindungi seluruh endpoint `/stations`.
- Helmet memasang security headers dan Throttler membatasi login.
- Prisma menggunakan query terparameterisasi, sehingga input tidak disisipkan sebagai SQL mentah (mitigasi SQL Injection).
- React melakukan escaping teks secara default. Hindari `dangerouslySetInnerHTML` untuk konten pengguna (mitigasi XSS).
- Demo menyimpan JWT di localStorage; untuk aplikasi produksi, cookie HttpOnly lebih aman terhadap pencurian token melalui XSS.
