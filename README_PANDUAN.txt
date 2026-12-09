PAKET PWA SMOT
================

URL Web App SMOT yang telah dipasang pada paket:
https://script.google.com/macros/s/AKfycbxcNmy2Aq5X90iELOHTR9mv0NLpfKQ_bfcDnXp82vlLIkMtx-XQZePgFatBxPx5T8Fg/exec

CARA DEPLOY KE NETLIFY
1. Ekstrak SMOT_PWA_NETLIFY.zip.
2. Buka Netlify -> Add new site -> Deploy manually (atau halaman deploy manual).
3. Unggah/seret folder SMOT_PWA yang berisi index.html, manifest.webmanifest,
   service-worker.js, dan folder icons. Jangan hanya mengunggah file ZIP.
4. Setelah deploy, buka alamat HTTPS Netlify yang diberikan.
5. Instal:
   - PC Chrome/Edge: ikon Install di address bar atau menu browser -> Install SMOT.
   - Android Chrome: menu ⋮ -> Install app / Add to Home screen.
   - iPhone/iPad Safari: Share -> Add to Home Screen.

CATATAN PENTING
- Paket ini adalah shell PWA SMOT. E-KAS dan Sekretariat tidak perlu diinstal terpisah.
- Data dan autentikasi tetap diproses oleh Web App Google Apps Script; koneksi internet
  diperlukan untuk login dan penggunaan modul.
- Service worker hanya menyimpan aset shell PWA. Data, login, dan respons Google Apps
  Script tidak disimpan offline.
- Halaman utama mencoba menampilkan Web App di dalam iframe. Google Apps Script dapat
  menolak embedding jika doGet() tidak mengizinkannya. Jika terjadi, gunakan tombol
  "Buka SMOT" pada layar cadangan, atau atur output HtmlService pada doGet() agar
  mengizinkan iframe (XFrameOptionsMode.ALLOWALL), lalu deploy ulang Web App.
- ALLOWALL mengizinkan situs lain membingkai halaman; gunakan hanya bila memang
  diperlukan dan tetap lindungi aplikasi dengan autentikasi serta otorisasi server-side.
- Paket ini belum membuktikan bahwa modul E-KAS dan Sekretariat sudah berfungsi
  sempurna di deployment. Uji login, hak akses, handoff, dan kedua modul setelah deploy.

IKON TERBARU
- Ikon SMOT baru sudah diterapkan pada ikon PWA 192x192, 512x512, dan maskable.
- File ikon sumber resolusi 1024x1024 tersedia sebagai ikon-smot-1024.png.
