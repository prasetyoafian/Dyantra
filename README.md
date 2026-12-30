# Dyantra — Project Documentation

## Arah proyek
Dyantra akan menjalani full refactoring dari sistem produksi saat ini menuju platform dengan Next.js, Rust, dan PostgreSQL. Website produksi saat ini tetap menjadi sumber kondisi aktual yang harus diaudit; dokumen ini bukan bukti bahwa arsitektur target sudah diterapkan.

## Lokasi dan repository
- Website: https://dyantra.id/
- Local project: `C:\Users\afian\Dyantra`
- VPS path terverifikasi 2026-12-30 via SSH: `/var/www/dyantra` (WordPress; vhost `dyantra.id` root ke path ini, PHP 8.3-FPM, TLS Certbot)
- Git remote yang diharapkan: `git@github.com:prasetyoafian/Dyantra.git`
- ESG source tambahan: `C:\docker\esg-platform`

## Urutan kerja utama
1. Audit read-only terhadap VPS, website, source, database, dan integrasi.
2. Backup sistem Dyantra yang sedang berjalan di VPS.
3. Download seluruh backup ke `C:\Users\afian\Dyantra\backup\`.
4. Verifikasi checksum, arsip, dan dump database di PC lokal.
5. Setelah verifikasi dan persetujuan eksplisit, kosongkan instalasi WordPress serta file lama Dyantra di VPS.
6. Deploy stack baru Next.js + Rust + PostgreSQL.
7. Uji layanan dan lakukan aktivasi produksi setelah persetujuan.

## Dokumen utama
- `AGENTS.md` — aturan kerja wajib.
- `PRD.md` — kebutuhan produk.
- `ARCHITECTURE.md` — rancangan arsitektur.
- `DATABASE.md` — rancangan database.
- `API_SPECIFICATION.md` — kontrak API.
- `UI_UX_GUIDELINES.md` — pedoman UI/UX.
- `SECURITY.md` — prinsip keamanan.
- `DEPLOYMENT.md` — prosedur backup, transfer, pembersihan, deployment, dan rollback.
- `TASKS.md` — urutan dan checklist eksekusi.
- `INTEGRATION.md` — integrasi, termasuk ESG Platform.
- `CHANGELOG.md` — catatan perubahan dokumen dan implementasi.

## Catatan penting
Semua detail implementasi yang belum dibuktikan melalui audit harus tetap ditandai sebagai perlu verifikasi. Tidak ada penghapusan produksi sebelum backup lokal lolos verifikasi. Tidak membuat file `.bak`; file sementara di VPS harus segera dihapus setelah digunakan.
