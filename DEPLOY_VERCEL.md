# Panduan Deploy ke Vercel — Kampanye Energi Bijak

Proyek ini sudah dikonfigurasi agar siap langsung di-deploy ke **Vercel** (frontend Vite + React + Tailwind CSS bersama Serverless Function `/api/chat` untuk chatbot Energi Bijak).

## 1. Deploy via GitHub + Vercel Dashboard (Direkomendasikan)

1. Push seluruh kode proyek ini ke repositori GitHub Anda.
2. Buka [vercel.com/new](https://vercel.com/new) dan klik **Import** pada repositori tersebut.
3. Pastikan pengaturan build otomatis terdeteksi dari `vercel.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Tambahkan **Environment Variable** di halaman konfigurasi proyek:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: API key Gemini Anda
5. Klik **Deploy**. Setelah selesai, landing page beserta endpoint `/api/chat` langsung aktif di domain `.vercel.app` Anda.

## 2. Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel env add GEMINI_API_KEY
vercel --prod
```

## Catatan Arsitektur

- `api/chat.ts` otomatis dijalankan oleh Vercel sebagai Serverless Function pada route `POST /api/chat`.
- `server.ts` digunakan untuk menjalankan server lokal / preview development pada port `3000`.
- `vercel.json` mengatur rewrite SPA agar navigasi halaman tetap mulus sambil mempertahankan endpoint `/api/*`.
