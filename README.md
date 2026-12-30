# AutoPrime Showroom — Frontend + Backend

Monorepo untuk aplikasi showroom mobil **AutoPrime Showroom**:
- **Frontend:** Vue 3 + Vite + Tailwind CSS v4 + Vue Router + Pinia
- **Backend:** Laravel 12 REST API (`/api/mobil`)

## Struktur
```
.
├── src/           # Aplikasi Vue 3
└── backend/       # Laravel 12 API
```

## Menjalankan Frontend
```bash
npm install
npm run dev
```
Default API: `http://localhost:8000/api` (atur via `VITE_API_BASE_URL` di `.env`).

## Menjalankan Backend
```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```
