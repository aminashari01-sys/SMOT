PAKET PWA SMOT - GITHUB PAGES
================================

PAKET INI BERISI
- index.html: tampilan utama PWA SMOT
- manifest.webmanifest: identitas dan pengaturan instalasi PWA
- service-worker.js: cache aset shell PWA
- icons/: ikon aplikasi 192, 512, dan maskable 512
- ikon-smot-1024.png: master ikon resolusi tinggi

ALAMAT BACKEND GOOGLE APPS SCRIPT
https://script.google.com/macros/s/AKfycbxcNmy2Aq5X90iELOHTR9mv0NLpfKQ_bfcDnXp82vlLIkMtx-XQZePgFatBxPx5T8Fg/exec

CARA UPLOAD KE GITHUB PAGES (TANPA COMMAND LINE)
1. Login ke https://github.com/.
2. Buat repository baru bernama SMOT-PWA.
3. Untuk GitHub Pages gratis, pilih Public.
4. Buka repository, pilih Add file > Upload files.
5. Buka folder SMOT_PWA_GITHUB di komputer, lalu pilih SELURUH ISI folder tersebut.
   Upload index.html, manifest.webmanifest, service-worker.js, ikon, folder icons,
   dan file panduan ini langsung ke root repository. Jangan upload folder pembungkusnya
   dan jangan hanya upload file ZIP.
6. Klik Commit changes.
7. Buka Settings > Pages.
8. Pada Build and deployment pilih Deploy from a branch.
9. Pilih branch main dan folder /(root), lalu Save.
10. Tunggu proses deployment selesai. Alamat akan berbentuk:
    https://USERNAME.github.io/SMOT-PWA/
    Ganti USERNAME dengan nama akun GitHub Anda.

CARA INSTALASI
- PC: buka alamat GitHub Pages melalui Chrome atau Edge, lalu pilih ikon Install
  di bilah alamat atau menu browser > Install app.
- Android: buka alamat tersebut melalui Chrome > menu titik tiga > Install app
  atau Tambahkan ke layar utama.
- iPhone/iPad: buka melalui Safari > Share > Add to Home Screen.

CATATAN PENTING
1. GitHub Pages hanya menjadi hosting file PWA. Login, database, dan proses bisnis
   tetap dijalankan oleh Google Apps Script dan database yang sudah ada.
2. PWA ini menggunakan iframe untuk memuat Web App Apps Script. Jika Google Apps
   Script menolak ditampilkan di dalam iframe, halaman dapat tetap kosong atau perlu
   dibuka langsung. Penggantian Netlify ke GitHub Pages tidak otomatis memperbaiki
   masalah izin iframe maupun routing/handoff modul.
3. Jangan mengubah atau menjalankan ulang setup database E-KAS/Sekretariat untuk
   memasang PWA ini. Upload PWA tidak memindahkan atau menghapus data database.
4. Service worker hanya menyimpan aset tampilan PWA pada GitHub Pages. Data dan
   respons Google Apps Script tidak disimpan offline.
5. Jika memperbarui file, upload perubahan ke repository. Bila ikon atau tampilan lama
   masih tersimpan, tutup aplikasi, bersihkan cache situs, atau hapus lalu instal ulang PWA.
6. Repository Public berarti file HTML, CSS, JavaScript, dan aset PWA dapat dilihat
   publik. Jangan pernah menaruh password, token rahasia, atau data anggota di repository.

STATUS PENGUJIAN
Paket disusun dan arsipnya diperiksa. Ini belum membuktikan aplikasi sudah berhasil
terhubung ke backend Apps Script, login, SSO, E-KAS, atau Sekretariat pada deployment
langsung. Pengujian tersebut harus dilakukan setelah GitHub Pages aktif.
