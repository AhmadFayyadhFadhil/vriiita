# VRITA Portfolio & Master CMS

Website portofolio editorial dengan tema **Midnight Persib** (Dark/Light dual theme), animasi halus, dan **Full Master CMS Admin Panel** untuk mengelola seluruh foto, teks, proyek, penghargaan, pelatihan, riwayat pendidikan, dan kartu lanyard.

## Struktur Folder

- `fe/` — Frontend (**React + Vite + Tailwind CSS + Framer Motion**)
- `be/` — Backend (**Laravel 12 REST API + Laravel Sanctum + MySQL**)

## Cara Menjalankan Lokal

### 1. Backend (`be/`)
```bash
cd be
composer install
cp .env.example .env
php artisan key:generate
# Sesuaikan DB_DATABASE=vrita_portfolio di .env (MySQL XAMPP)
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

### 2. Frontend (`fe/`)
```bash
cd fe
npm install
npm run dev
```

Buka `http://localhost:5173` untuk portofolio publik, dan `http://localhost:5173/admin/login` untuk panel admin.
