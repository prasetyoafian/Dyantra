# DEPLOYMENT — Dyantra

## Prinsip deployment
Deployment Dyantra adalah penggantian sistem produksi WordPress lama dengan stack baru. **Tidak boleh dimulai dengan menghapus instalasi lama.** Backup VPS harus dibuat, diunduh ke PC lokal, dan diverifikasi terlebih dahulu.

## Lingkungan
- Domain: `https://dyantra.id/`
- Path produksi terverifikasi 2026-12-30 via SSH: `/var/www/dyantra` (WordPress 810M; vhost `dyantra.id`; MariaDB 10.11, database `dyantra_db`, prefix `dyantra`). Proyek lain di `/var/www/` (afiandp, esgupdate, irentaljogja, dsb.) tidak boleh disentuh.
- Folder kerja lokal: `C:\Users\afian\Dyantra`
- Target frontend: Next.js.
- Target backend: Rust.
- Target database: PostgreSQL.
- Repository: `git@github.com:prasetyoafian/Dyantra.git` (verifikasi `git remote -v`).

## Tahap A — Audit read-only
Sebelum backup, periksa host, filesystem, service, konfigurasi virtual host, database engine, document root, symlink, cron, dan integrasi. Jangan menampilkan secret di terminal output yang dibagikan. Pastikan direktori `/var/www/dyantra` benar-benar milik Dyantra.

## Tahap B — Backup di VPS
Backup harus mencakup:
1. Source code dan seluruh file aplikasi.
2. WordPress core, `wp-content`, uploads/media, tema, plugin, dan konfigurasi relevan.
3. Database lengkap menggunakan mekanisme dump yang sesuai engine aktual.
4. Konfigurasi Nginx/vhost Dyantra, konfigurasi runtime, cron, dan service terkait.
5. Manifest inventaris dan checksum SHA-256.

Simpan artefak backup di lokasi non-public dengan permission terbatas. Jangan menyimpan backup di document root. Jangan memasukkan secret ke repository.

## Tahap C — Transfer ke PC lokal
Tujuan lokal: `C:\Users\afian\Dyantra\backup\`.

Gunakan SCP/SFTP atau mekanisme transfer tepercaya dari PC. Transfer seluruh artefak dan manifest. Setelah transfer, bandingkan checksum SHA-256 lokal dengan checksum yang dihitung di VPS. Uji arsip dan validasi dump database dengan restore ke lingkungan uji lokal/terisolasi.

**Gate wajib:** backup dianggap aman hanya setelah semua file terverifikasi, arsip dapat dibaca, dan dump database lolos validasi. Catat bukti verifikasi. Jangan lanjut jika ada ketidaksesuaian.

## Tahap D — Persetujuan dan pembersihan
Sebelum penghapusan, siapkan daftar eksplisit path dan resource yang akan dibersihkan. Pastikan tidak ada aplikasi lain yang menggunakan direktori, database, konfigurasi, sertifikat, atau service terkait. Dapatkan persetujuan eksplisit pemilik proyek.

Setelah disetujui, kosongkan instalasi WordPress dan file lama Dyantra pada path yang telah dipastikan. Database lama tidak otomatis dihapus: keputusan mempertahankan, mengarsipkan, atau menghapusnya harus dibuat setelah kebutuhan migrasi data ditentukan. Jangan menyentuh resource proyek lain.

## Tahap E — Deployment baru
- Deploy frontend Next.js dan backend Rust sesuai arsitektur final.
- Konfigurasikan PostgreSQL dengan user/role least privilege.
- Terapkan schema migration yang telah diuji.
- Konfigurasikan Nginx reverse proxy dan TLS secara terisolasi untuk Dyantra.
- Integrasikan ESG Platform pada `/esgplatform` setelah kompatibilitas routing, cookie/session, asset path, dan API terbukti.
- Jalankan smoke test dan observability checks.

Aktivasi produksi memerlukan persetujuan eksplisit. Jangan mengubah DNS atau mengalihkan trafik sebelum kesiapan tervalidasi.

## File sementara di VPS
Hindari membuat script sementara di VPS. Jika proses mengharuskan file `.py`, `.sh`, patch, atau arsip sementara, buat di direktori sementara non-public dengan permission terbatas, jalankan, lalu hapus segera setelah selesai. Verifikasi penghapusan. Jangan meninggalkan file `.bak`.

## Rollback
Rollback menggunakan backup lokal yang telah diverifikasi. Dokumentasikan prosedur pemulihan file, database, konfigurasi, dan routing sebelum deployment. Jangan mengandalkan backup yang hanya tersimpan di VPS yang sama.
