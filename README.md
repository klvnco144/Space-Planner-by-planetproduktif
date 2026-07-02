# 🌌 Space Planner Pro

Personal productivity planner bertema luar angkasa — Planner harian, Kalender + kegiatan rutin, Habit tracker, dan To-Do list. Dibangun dengan Next.js (App Router), TypeScript, Tailwind CSS, dan Supabase.

## Stack

- **Frontend**: Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS
- **Backend**: Supabase (Auth, PostgreSQL, Row Level Security)
- **State/Data fetching**: TanStack Query (React Query) + Next.js Server Actions
- **Testing**: Vitest + Testing Library (unit/component) · Playwright (E2E)
- **Hosting**: Vercel

---

## 1. Instalasi

```bash
git clone <url-repo-kamu>
cd space-planner-pro
npm install
```

## 2. Setup Supabase

### a. Buat project baru
1. Buka [supabase.com](https://supabase.com) → **New Project**.
2. Catat **Project URL** dan **anon public key** dari Project Settings → API.

### b. Jalankan schema database
Install Supabase CLI kalau belum ada:
```bash
npm install -g supabase
```
Login & hubungkan ke project:
```bash
supabase login
supabase link --project-ref <project-id-kamu>
```
Jalankan migration (lihat `supabase/migrations/0001_init.sql`):
```bash
supabase db push
```
Ini akan membuat semua tabel (`profiles`, `plans`, `days`, `activities`, `routines`, `habits`, `habit_logs`, `todos`), mengaktifkan Row Level Security, dan setup trigger auto-provisioning (profil + 6 habit default) saat user baru daftar.

### c. Generate ulang tipe TypeScript dari schema asli
```bash
npm run supabase:types
```
Ini akan menimpa `types/database.types.ts` (yang sebelumnya ditulis manual) dengan tipe yang 100% akurat terhadap database sungguhan kamu.

### d. Aktifkan Google OAuth (opsional, untuk tombol "Lanjutkan dengan Google")
1. Di Supabase Dashboard → Authentication → Providers → **Google** → Enable.
2. Buat OAuth Client di [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
3. Authorized redirect URI: `https://<project-id>.supabase.co/auth/v1/callback`
4. Salin Client ID & Secret ke pengaturan provider Google di Supabase.

## 3. Environment Variables

Salin `.env.example` menjadi `.env.local`, lalu isi dengan kredensial dari langkah 2a:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Menjalankan secara lokal

```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) — akan otomatis redirect ke `/login` kalau belum ada session.

## 5. Testing

```bash
npm run test        # unit + component test (Vitest)
npm run test:watch  # mode watch
npm run test:e2e    # E2E test (Playwright, butuh `npm run dev` jalan atau otomatis di-start)
```

## 6. Deploy ke Vercel

### Cara tercepat (lewat dashboard)
1. Push project ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) → import repo tersebut.
3. Vercel otomatis mendeteksi Next.js — tidak perlu ubah build settings.
4. Di bagian **Environment Variables**, isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` (sama seperti `.env.local`).
5. Klik **Deploy**.

### Lewat CLI
```bash
npm install -g vercel
vercel login
vercel          # deploy preview
vercel --prod   # deploy production
```

### Setelah deploy: update redirect URL Supabase
Di Supabase Dashboard → Authentication → URL Configuration, tambahkan domain Vercel kamu:
- **Site URL**: `https://your-app.vercel.app`
- **Redirect URLs**: `https://your-app.vercel.app/auth/callback`

Kalau ini terlewat, login Google akan gagal redirect balik ke app setelah OAuth (tetap jalan di localhost, tapi error di production).

## 7. CI/CD

Repo ini sudah dilengkapi `.github/workflows/ci.yml` yang otomatis menjalankan type-check, unit test, dan build setiap push/PR ke `main`. Tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` sebagai **GitHub Secrets** (Settings → Secrets and variables → Actions) supaya step build tidak gagal.

---

## Struktur Project

```
app/                    → Routing Next.js (route groups: auth, app)
components/ui/          → Komponen presentational reusable (Ring, ClockTimeline, dll)
components/layout/      → Komponen layout (LogoutButton, dll)
features/                → Modul per domain (planner, calendar, habits, todos, auth)
  <feature>/components/  → UI spesifik fitur
  <feature>/hooks/        → React Query hooks
  <feature>/actions/      → Server Actions
services/                → Lapisan CRUD murni ke Supabase (tidak tahu soal React)
lib/supabase/             → Supabase client (browser & server) + middleware
types/                    → Tipe TypeScript (domain + database)
utils/                    → Fungsi murni (date, routine logic, constants)
supabase/migrations/      → Schema SQL
e2e/                       → Playwright test
```

## Status Migrasi

✅ Analisis project asli · ✅ Arsitektur · ✅ Skema database · ✅ Struktur folder
✅ Tab Planner, Kalender, Habit (lengkap, tersambung ke Supabase)
✅ Authentication (Google + Email/Password)
✅ Landing page marketing (`/`) — publik, CTA dinamis sesuai status login
✅ Unit test logic inti + beberapa komponen
✅ Build tervalidasi (`next build` sukses)
⏳ E2E test penuh — scaffold sudah ada, butuh project Supabase staging untuk dijalankan di CI
⏳ Harga di halaman `/harga` masih placeholder — sesuaikan di `features/marketing/components/pricing-section.tsx`
