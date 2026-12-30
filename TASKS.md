# TASKS — Dyantra Full Refactoring

Status awal seluruh task adalah **belum diverifikasi**. Jangan menandai selesai hanya karena perintah telah dijalankan; simpan bukti hasil pemeriksaan.

## Fase 0 — Persiapan dan inventaris (read-only)
- [x] Konfirmasi akses SSH dan identitas host VPS. (root@srv1911512, 2026-12-30)
- [x] Inventaris OS, disk, RAM, CPU, service, port, Nginx, SSL, cron, firewall, dan proses aktif. (96G/50G lapang; PHP 8.3.6; nginx 1.24.0; MariaDB 10.11; tanpa cron dyantra; TLS kedaluwarsa 2026-11-16)
- [x] Petakan seluruh virtual host dan pastikan mana yang khusus Dyantra. (vhost `dyantra.id`; 8+ proyek lain dipetakan)
- [x] Identifikasi document root WordPress Dyantra dan seluruh direktori upload/media. (`/var/www/dyantra`, 810M, 3.418 entri uploads)
- [x] Identifikasi database engine, nama database, user, ukuran, tabel, dan dependensi WordPress tanpa menampilkan kredensial. (MariaDB, `dyantra_db`, prefix `dyantra`, 66 tabel)
- [x] Inventaris plugin, tema, konfigurasi, integrasi eksternal, email, cache, dan job terjadwal. (bukti di AUDIT_FASE0.md)
- [x] Audit source lokal dan bandingkan dengan sistem produksi; catat perbedaan. (zip hanya 2 gambar; ESG di C:\docker\esg-platform)
- [x] Audit `C:\docker\esg-platform` dan ketergantungannya. (FastAPI+Next.js 14+postgres:16; tanpa basePath; secret hardcoded)
- [x] Buat rencana backup dengan daftar artefak dan estimasi ruang. (3 artefak ~467MB — backup/MANIFEST.md)

## Fase 1 — Backup produksi VPS (wajib sebelum perubahan)
- [x] Backup seluruh source dan file Dyantra yang berjalan di VPS. (`dyantra-files.tar.gz` 464.962.878 byte)
- [x] Backup WordPress lengkap, termasuk `wp-content/uploads`, tema, plugin, konfigurasi yang diperlukan, dan file tersembunyi yang relevan. (24.454 entri)
- [x] Ekspor database Dyantra secara konsisten menggunakan tool sesuai database engine aktual. (`mariadb-dump --single-transaction`)
- [x] Backup konfigurasi virtual host Nginx Dyantra dan konfigurasi aplikasi terkait. (vhost `dyantra.id`)
- [x] Catat versi runtime, service, cron, permission, symlink, dan konfigurasi DNS/SSL yang relevan. (tanpa symlink/cron dyantra)
- [x] Simpan checksum SHA-256 untuk setiap artefak backup. (SHA256SUMS di VPS + lokal)
- [x] Hindari memasukkan private key, token, atau secret ke dokumentasi/Git; secret backup harus disimpan secara aman. (backup/ di-gitignore)

## Fase 2 — Download dan verifikasi di PC lokal
- [x] Unduh seluruh backup VPS ke `C:\Users\afian\Dyantra\backup\`. (4 file via scp)
- [x] Pastikan semua file selesai ditransfer dan ukuran cocok dengan sumber. (identik byte-per-byte)
- [x] Verifikasi checksum SHA-256 lokal terhadap checksum sumber. (3/3 cocok)
- [x] Uji integritas arsip tanpa mengekstrak ke direktori produksi. (`tar -tzf` penuh tanpa error)
- [x] Validasi dump database dapat dibaca dan dapat dipulihkan ke database uji terisolasi. (restore rehearsal 66 tabel + drop bersih)
- [x] Buat manifest backup berisi nama artefak, ukuran, checksum, waktu backup, dan sumber. (`backup/MANIFEST.md`)
- [x] **Gate:** jangan lanjut jika ada file hilang, checksum berbeda, arsip rusak, atau dump tidak valid. (lolos 2026-12-30)

## Fase 3 — Persetujuan pembersihan VPS
- [x] Tampilkan daftar path, database, service, dan virtual host yang akan dihapus/diubah. (file `/var/www/dyantra` saja)
- [x] Pastikan tidak ada resource bersama milik proyek lain. (14 tetangga dipetakan)
- [x] Konfirmasi backup lokal terverifikasi. (MANIFEST.md)
- [x] Dapatkan persetujuan eksplisit pemilik proyek untuk pembersihan produksi. (file saja, 2026-12-30)

## Fase 4 — Pembersihan instalasi lama
- [x] Hentikan hanya service/job Dyantra yang perlu dihentikan. (tidak ada service/cron khusus Dyantra)
- [x] Kosongkan instalasi WordPress Dyantra dan file lama pada path yang telah disetujui. (`/var/www/dyantra` kosong; direktori milik www-data dipertahankan)
- [x] Tangani database lama hanya sesuai keputusan migrasi dan persetujuan terpisah; jangan menghapus database secara asumtif. (`dyantra_db` dipertahankan, 66 tabel utuh)
- [x] Jangan menghapus konfigurasi global, sertifikat, shared storage, atau service proyek lain. (tetangga + vhost + sertifikat tak disentuh)
- [x] Hapus file sementara `.py`, `.sh`, patch, dan arsip sementara yang dibuat di VPS; verifikasi tidak tertinggal. (tidak pernah dibuat; salinan backup `/root/dyantra-backup-20261230/` dipertahankan sebagai cadangan kedua)

## Fase 5 — Implementasi dan deployment stack baru
- [ ] Finalisasi arsitektur Next.js + Rust + PostgreSQL berdasarkan audit. (Frontend fase statis tayang; backend Rust + Postgres menyusul.)
- [x] Tentukan strategi migrasi konten/media WordPress dan pemetaan data. (Hanya materi Indonesia terverifikasi; demo tema dikecualikan.)
- [ ] Implementasikan backend Rust dan API contract.
- [x] Implementasikan frontend Next.js. (Statis 14 rute Next 16.5.3 + React 19.3.1, maks 500 baris/file.)
- [ ] Siapkan PostgreSQL, migration, backup policy, dan least-privilege roles.
- [ ] Rancang tautan submenu ESG Platform (target hosting + batas autentikasi) setelah kebutuhan disetujui. (Bukan proxy `/esgplatform` — diputuskan 2026-12-30.)
- [x] Siapkan Nginx/reverse proxy dan TLS tanpa mengganggu virtual host lain. (Vhost statis + sertifikat baru khusus dyantra.id, valid s.d. 2027-03-30.)
- [x] Jalankan test, security checks, migration rehearsal, dan smoke tests. (Build + lint hijau; smoke 7 rute 200 + 1 rute 404.)
- [x] Deploy ke produksi hanya setelah persetujuan eksplisit. (Disetujui 2026-12-30; export statis fase 1.)

## Fase 6 — Verifikasi pascadeploy
- [ ] Uji halaman publik, dashboard/admin, API, autentikasi, form, email, dan integrasi.
- [ ] Uji redirect, canonical, metadata SEO, sitemap, robots, dan status kode.
- [ ] Pantau log aplikasi, Nginx, database, resource VPS, dan error rate.
- [ ] Verifikasi backup baru dan prosedur restore.
- [ ] Commit seluruh perubahan kode/dokumen yang sudah ditinjau.

## Kriteria selesai
Sistem baru berjalan dan lolos pengujian; backup lama tersedia dan terverifikasi di PC lokal; tidak ada file sementara tertinggal di VPS; proyek lain tidak terdampak; dokumentasi dan Git sesuai kondisi aktual.
