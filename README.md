# AutoPrime Showroom — Frontend + Backend

Monorepo aplikasi showroom mobil **AutoPrime Showroom**:

- **Backend:** Laravel 12 REST API (`/api/mobil`)
- **Frontend:** Vue 3 + Vite + Tailwind CSS v4 + Vue Router + Pinia + Axios

## Fitur

- **Katalog publik** — hero dengan unit unggulan, pencarian, statistik, strip brand, filter brand/status/transmisi/bahan bakar, sorting, grid kartu responsif, modal detail, pagination.
- **Dashboard admin** — statistik unit, tabel data, tambah/edit/hapus unit dengan validasi dan konfirmasi, toast notification.
- **Konten pendukung** — keunggulan layanan, testimoni pelanggan, banner CTA.
- **Desain** — dark premium dengan aksen crimson, animasi reveal & transisi halus, responsif mobile-first, bahasa Indonesia.

## Menjalankan dengan Docker (paling mudah)

Prasyarat: Docker + Docker Compose. Jalankan dari root repo:

```bash
docker compose up --build
```

| Layanan | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000/api/mobil |

Database memakai SQLite di volume Docker (`backend_data`), otomatis dimigrasi dan di-seed 100 unit saat pertama kali dijalankan. Frontend dilayani Nginx dan meneruskan `/api` ke service `backend`.

## Menjalankan manual (development)

### Backend

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
# set DB_CONNECTION=sqlite dan DB_DATABASE=/path/absolut/database/database.sqlite bila tidak memakai MySQL
php artisan migrate --seed
php artisan serve
```

API tersedia di `http://localhost:8000/api/mobil`, dokumentasi Scramble di `http://localhost:8000/docs/api`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Default API: `http://localhost:8000/api` (atur lewat `VITE_API_BASE_URL` di `frontend/.env`).

## Build produksi frontend

```bash
cd frontend
npm run build
```

## Struktur

```
.
├── backend/              # Laravel 12 API
│   ├── app/
│   ├── database/
│   ├── Dockerfile
│   └── ...
├── frontend/             # Aplikasi Vue 3
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── vite.config.js
│   └── ...
├── docker-compose.yml
└── .gitignore
```

## Kredit

- **Backend & API:** Naila Wika Nur A'ilah — [@wikanurailahnaila](https://github.com/wikanurailahnaila)
- **Frontend & integrasi:** [@skhis008](https://github.com/skhis008)
