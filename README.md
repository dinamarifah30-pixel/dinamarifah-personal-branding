# Portofolio & Biodata Dina Ma'rifah (10 DKV)

Website biodata dan portofolio karya kelas 10 DKV SMK 4 PPU milik **Dina Ma'rifah** yang dibangun dengan React, Vite, dan Tailwind CSS.

## Deploy melalui GitHub Pages

1. Push proyek ini ke repository GitHub Anda (`main` atau `master`).
2. Di repository GitHub Anda, buka **Settings → Pages → Build and deployment → Source** lalu pilih **GitHub Actions**.
3. Pastikan file `.github/workflows/deploy.yml` ada di repository GitHub Anda untuk menjalankan `npm install --legacy-peer-deps` dan `npm run build` lalu mempublikasikan folder `dist`.

## Menjalankan & Build Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat hasil build produksi (`dist/`):

```bash
npm run build
npm run preview
```
