# Daily Work Log - 2025-12-29

## Overview
Focus hari ini adalah penyempurnaan UI/UX, konten, dan visual polish untuk portfolio website **Akmal.dev**.

## Rincian Pekerjaan

### 1. Branding & Konten
- **Rebranding**: Mengubah nama menjadi "Akmal.dev".
- **About Me**: Update konten biografi dan layout (Inverted Pyramid style).
- **Tech Stack**: Update daftar teknologi (menambah PHP, Laravel, dll; menghapus yang tidak relevan).
- **Stats**: Menghapus section Stats yang tidak diperlukan.

### 2. Header & Navigasi
- **Menu Reordering**: Memperbaiki urutan menu agar sesuai alur scroll halaman:
  `Home -> About -> Projects -> Contact`.
- **Logic**: Tech Stack digabungkan flow-nya setelah About (tidak ada menu khusus).

### 3. Hero Section (Update Besar)
- **Video Avatar**: Mengganti foto statis dengan video looping `MeV.mp4` + background kuning.
- **Layout Adjustments**:
  - Mengurangi padding atas desktop agar konten naik lebih tinggi.
  - Memastikan jarak avatar ke navbar proporsional (`pt-4`).
- **Scroll Indicator**:
  - Menambahkan animasi teks "Scroll Down" + Arrow.
  - Styling arrow menjadi abu-abu, kecil, dan layout horizontal (sebelah kanan teks).
  - Mengatur posisi (`bottom-20`) agar tidak nabrak dengan social icons.
- **Dark Mode Effect**: Menambahkan efek *glow* (cahaya) di belakang avatar khusus mode gelap.

### 4. Layout & Spacing
- **Compact Spacing**: Mengurangi jarak (gap) antara section "About Me" dan "Tech Stack" agar terlihat menyatu.
- **Mobile Optimization**: Menambah padding atas pada section "About Me" di tampilan mobile agar tidak terlalu mepet.
- **Scroll Behavior**: Memaksa halaman scroll ke paling atas (`0,0`) saat di-refresh (mematikan auto-scroll browser).

### 5. Deployment
- **Git Initialization**: Setup git repository lokal.
- **GitHub Push**: Push source code ke remote repository: `https://github.com/nearmeoi/MyPorto`.
