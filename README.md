# AutoPrime Showroom — Frontend + Backend

Monorepo aplikasi showroom mobil **AutoPrime Showroom**:

- **Backend:** Laravel 12 REST API (`/api/mobil`)
- **Frontend:** Vue 3 + TypeScript + Vite + Tailwind CSS v4 + Vue Router + Pinia + Axios + Motion for Vue

## Fitur

- **Katalog publik** — hero dengan unit unggulan, pencarian, statistik, strip brand, filter brand/status/transmisi/bahan bakar, sorting, grid kartu responsif, modal detail, pagination.
- **Dashboard admin** — statistik unit, tabel data, tambah/edit/hapus unit dengan validasi dan konfirmasi, toast notification.
- **Konten pendukung** — keunggulan layanan, testimoni pelanggan, FAQ interaktif, banner CTA.
- **Animasi** — Motion for Vue (Framer Motion) untuk hero full-bleed, transisi halaman, modal, dan animasi scroll yang halus; seluruh logika bertipe TypeScript strict (`vue-tsc`).
- **Desain** — penggabungan dua tema: katalog cetak terang (kertas krem, tinta hitam, aksen cobalt, label harga, shadow offset) dengan section tinta gelap (marquee brand, keunggulan, CTA, footer). Hirarki jelas: judul Archivo bold, body Inter Tight, label sans semibold, CTA utama biru solid vs sekunder outline/underline.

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

### Pemeriksaan tipe & build produksi

```bash
cd frontend
npm run typecheck   # vue-tsc --noEmit
npm run build       # typecheck + vite build
```

## Struktur

```
.
├── backend/              # Laravel 12 API
│   ├── app/
│   ├── database/
│   ├── Dockerfile
│   └── ...
├── frontend/             # Aplikasi Vue 3 + TypeScript
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── ...
├── docker-compose.yml
└── .gitignore
```

## Kontributor

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/wikanurailahnaila">
        <img src="https://github.com/wikanurailahnaila.png?size=120" width="96" alt="Naila Wika Nur A'ilah" /><br />
        <b>Naila Wika Nur A'ilah</b>
      </a><br />
      Backend &amp; API
    </td>
    <td align="center" width="160">
      <a href="https://github.com/skhis008">
        <img src="https://github.com/skhis008.png?size=120" width="96" alt="skhis008" /><br />
        <b>skhis008</b>
      </a><br />
      Frontend &amp; integrasi
    </td>
  </tr>
</table>
