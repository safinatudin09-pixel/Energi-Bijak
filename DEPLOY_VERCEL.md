# Panduan Deploy ke Vercel — Kampanye Energi Bijak

Proyek ini sudah dikonfigurasi agar siap langsung di-deploy ke **Vercel** (frontend Vite + React + Tailwind CSS bersama Serverless Function `/api/chat` untuk chatbot Energi Bijak).

## 1. Deploy via GitHub + Vercel Dashboard (Direkomendasikan)

1. Push seluruh kode proyek ini ke repositori GitHub Anda.
2. Buka [vercel.com/new](https://vercel.com/new) dan klik **Import** pada repositori tersebut.
3. Pastikan pengaturan build otomatis terdeteksi dari `vercel.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Konfigurasi Webhook n8n**:
   - Endpoint `/api/chat` sudah langsung terhubung ke webhook produksi n8n Anda secara default melalui server-side proxy.
   - Jika ingin mengganti URL webhook tanpa mengubah kode, tambahkan Environment Variable `N8N_WEBHOOK_URL` di halaman **Settings > Environment Variables** proyek Vercel.
   - Pastikan workflow n8n Anda dalam status **Active** (toggle kanan atas di editor n8n) dengan metode **POST**.
5. Klik **Deploy**. Setelah selesai, landing page beserta endpoint `/api/chat` langsung aktif di domain `.vercel.app` Anda.

## 2. Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

## Catatan Arsitektur

- `api/chat.ts` otomatis dijalankan oleh Vercel sebagai Serverless Function pada route `POST /api/chat` yang meneruskan payload (`sessionId`, `chatInput`, `message`, `history`) ke webhook n8n.
- `server.ts` digunakan untuk menjalankan server lokal / preview development pada port `3000`.
- `vercel.json` mengatur rewrite SPA agar navigasi halaman tetap mulus sambil mempertahankan endpoint `/api/*`.
