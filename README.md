# ErwinAffiliator Studio

Aplikasi web **Next.js + Tailwind CSS** siap deploy ke **Vercel** untuk merancang video affiliate (TikTok Shop, Shopee Video, Instagram Reels, YouTube Shorts) lengkap dengan:

- **Input Produk & Model**: Nama produk, kategori, keunggulan (USP), harga/promo, deskripsi model, serta upload **Foto Produk** & **Foto Model**.
- **Indikator Nuansa & Lighting**: 6 preset visual lengkap dengan palet warna, meteran energi, kisaran BPM, dan catatan color grading (*Soft Aesthetic*, *Brutal Hard-Sell*, *UGC Curhat*, *Luxury Editorial*, *Problem-Solution*, *Cozy Golden Hour*).
- **Tema Editing Video**: 6 gaya editing (*Fast-Cut Viral*, *UGC Handheld*, *Cinematic B-Roll*, *ASMR Sensory*, *Before-After Reveal*, *POV First-Person*) lengkap dengan tempo cut, tips CapCut, dan arahan SFX/BGM.
- **Formula Hook 3 Detik**: 5 formula pemancing klik (*Pain Point*, *Curiosity Gap*, *Social Proof*, *Price-Value Shock*, *Visual Proof 3 Detik*).
- **Jembatan Langsung Google Flow (`flow.google`)**: Prompt setiap scene diformat khusus untuk mode **Ingredients to Video** (menyebut `@Model` dan `@Product`), dilengkapi tombol **Copy & Buka Flow**.
- **Mode Brutal Konten**: Generate 4x / 6x / 8x variasi konsep sekaligus, lengkap dengan checklist progres render per scene serta export `.TXT` dan `.CSV`.

## Jalankan di Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Deploy ke Vercel

1. Upload folder `flow-affiliate-studio` ke GitHub repository, lalu import di [vercel.com/new](https://vercel.com/new), **atau** jalankan dari terminal:
   ```bash
   npx vercel --prod
   ```
2. *(Opsional)* Tambahkan Environment Variable `GEMINI_API_KEY` di dashboard Vercel jika ingin mengaktifkan **Gemini AI Vision Director** secara global (tanpa key pun aplikasi tetap berfungsi penuh memakai Smart Affiliate Prompt Engine, dan pengguna juga dapat memasukkan API key sendiri langsung dari browser).
