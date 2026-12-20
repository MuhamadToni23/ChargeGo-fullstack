# Pemetaan ChargeGo terhadap instruksi tugas

## Pekan 9 — NestJS Dasar + Struktur MVC
- Resource utama: `ChargerStation`.
- Entity/model memiliki lebih dari lima field dengan tipe String, Float, Int, Boolean, DateTime.
- Controller dan Service terpisah; controller memakai dependency injection.
- CRUD: POST, GET, GET by ID, PATCH, DELETE.
- DTO create/update memakai class-validator; ValidationPipe global aktif.
- Error: NotFoundException, BadRequestException, ConflictException, UnauthorizedException.
- File REST Client: `backend/requests.http`.

## Pekan 10 — REST API + PostgreSQL + Prisma
- `backend/prisma/schema.prisma` mendefinisikan User dan ChargerStation.
- PrismaService menjadi provider global.
- CRUD tersimpan di PostgreSQL, bukan array di memori.
- Filter query dan pagination disediakan pada GET `/stations`.

## Pekan 11 — JWT Auth + Keamanan Dasar
- Register dan login tersedia.
- Password di-hash dengan bcrypt cost 12.
- Login menerbitkan JWT; JwtAuthGuard melindungi seluruh route `/stations`.
- Login dibatasi 5 percobaan per menit; Helmet mengaktifkan security headers.
- Mitigasi SQL Injection: operasi database menggunakan Prisma Client, bukan menyusun SQL dari input pengguna.
- Mitigasi XSS: React escaping teks secara default; tidak menggunakan `dangerouslySetInnerHTML`.

## Pekan 12 — Testing + Optimisasi Performa
- Tiga fungsi murni: `validateStationForm`, `filterStations`, `formatAvailability`.
- Masing-masing fungsi memiliki minimal tiga test Vitest dengan kasus normal dan edge.
- Optimisasi: debounce input pencarian, useMemo untuk filter/pagination, pagination daftar, lazy loading gambar kartu.
- Jalankan Lighthouse sendiri sebelum/sesudah perubahan dan catat skor aktual. Nilai tidak dapat disertakan dari lingkungan pengembangan ini.
