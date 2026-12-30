# Audit Fase 0 (Lokal, Read-Only) — 2026-12-30

Status: inventaris lokal selesai. Audit VPS (SSH) **belum dilakukan** —
menunggu kredensial/host dari pemilik proyek. Tidak ada perubahan apa pun
di VPS pada tahap ini.

## 1. Situs produksi https://dyantra.id/
- Terverifikasi hidup (HTTP 200) dan berjalan di **WordPress**:
  `wp-content/uploads`, `wp-content/plugins/revslider`, tema gaya Ancora.
- Struktur navigasi: Beranda, Alat, Solusi, Publikasi, Media
  (Artikel/Galeri/Video), Tentang (Sejarah/Tim/Kontak).
- Rute `https://dyantra.id/esgplatform` → **HTTP 404**: ESG Platform
  belum terintegrasi/publik. Klaim integrasi di dokumen target masih
  berupa rencana (ADR-003 terbuka).

## 2. Aset lokal `C:\Users\afian\Dyantra\`
- Dokumen: AGENTS, README, PRD, ARCHITECTURE, DATABASE,
  API_SPECIFICATION, UI_UX_GUIDELINES, SECURITY, DEPLOYMENT,
  TASKS, INTEGRATION, CHANGELOG — seluruhnya dibaca.
- `Dyantra Consulting.zip` (4.583.016 byte): berisi 2 file gambar
  (`feey-bwsTJMnhcwE-unsplash 1.png` dan varian `-1`), bukan source code.
- `backup/` belum ada → **dibuat** (`backup\.gitkeep`), masih kosong.
- Bukan repository Git (tidak ada `.git`); `.hg`/`.sl` kosong.
  Inisialisasi Git dan remote `git@github.com:prasetyoafian/Dyantra.git`
  menunggu konfirmasi.

## 3. ESG Platform `C:\docker\esg-platform` (audit source aktual)
- `docker-compose.yml`: postgres:16 (+ pgadmin), backend FastAPI
  (port 8000), frontend Next.js 14 (port 3000). Volume: `pgdata`,
  `./sql:/docker-entrypoint-initdb.d`, 1 file xlsx + `transkrip-chat` (ro).
- Backend (`backend/`): FastAPI + SQLAlchemy + Alembic (`alembic/`,
  `alembic.ini`); routes: assessments, controls, dashboard, emissions,
  esg_assessment, external, import_export, sdg, standards;
  `services/import_service.py`; `tests/` dan `tools/` ada.
- Frontend (`frontend/src`): Next.js 14 + React 18 + Tailwind;
  rute app: admin/mappings, controls, dashboard, emissions,
  esg, esg-assessment, import, login, reports, sdg, standards.
  `next.config.js` me-rewrite `/api/:path*` ke backend
  (`BACKEND_URL`, default `http://backend:8000`) — **tanpa `basePath`**,
  jadi deployment di bawah prefix `/esgplatform` butuh uji/penyesuaian
  (ADR-003).
- SQL (`sql/`): `esg_schema.sql`, `esg_schema_v2.sql`,
  `seed_controls_data.sql`, `seed_data.sql`, `seed_scope3_data.sql`.
- Temuan keamanan awal (untuk ADR-005): `backend/main.py` memakai
  secret key hardcoded nilai dev dan CORS hanya localhost —
  wajib diganti secret manager sebelum integrasi produksi.

## 4. Perkakas mesin lokal
- `ssh.exe/scp.exe/sftp.exe` tersedia (OpenSSH Windows).
- `git` 2.53.0 tersedia. Tidak ada CLI hostinger terinstal;
  `HOSTINGER_API_TOKEN` terdeteksi di environment (nilai tidak dicatat).
- Tidak ada `~/.ssh/config` dan tidak ada host/user/key VPS yang
  diketahui selain path `/var/www/dyantra` (belum terverifikasi).

## 5. Verifikasi VPS via SSH — 2026-12-30 (sesi sandbox dibuka penuh)
- Koneksi: `root@187.77.131.201` (alias `vps`), host `srv1911512`. OK.
- Folder Dyantra: **`/var/www/dyantra`** (bukan `dyantra.id`) — instalasi
  WordPress lengkap (`wp-admin`, `wp-content`, `wp-includes`,
  `wp-config.php` 2025-08-18). Total 810M; disk lapang 50G.
- Vhost `/etc/nginx/sites-enabled/dyantra.id`: `server_name dyantra.id
  www.dyantra.id`, `root /var/www/dyantra`, PHP 8.3-FPM, TLS Certbot.
- Database: MariaDB 10.11 (`mysql Ver 15.1 Distrib 10.11.14-MariaDB`);
  `DB_NAME=dyantra_db`, prefix `dyantra`. Kredensial tidak dicatat.
- Tetangga di `/var/www/` (jangan disentuh): afiandp,
  consulting.verity-wbs.com, esgupdate, html, irentaljogja,
  irentaljogja.id, letsencrypt, pump, quant-trading, sniper-docs,
  velotechna, veritywbs (+ 1 file sql backup proyek lain).
  Catatan: `/var/www/esgupdate` **dikonfirmasi pemilik proyek
  2026-12-30 sebagai proyek lain** (web berita: `esgupdate.id`,
  `api.esgupdate.id`, `cms.esgupdate.id`) — dilarang disentuh.
- Keputusan ESG 2026-12-30: ESG Platform masuk sebagai tautan submenu
  (mis. menu Produk), bukan reverse proxy `/esgplatform`.
- **Go-live fase 1 (2026-12-30, atas persetujuan eksplisit):**
  `https://dyantra.id/` tayang 200 — export statis Next.js 16
  (14 rute) di `/var/www/dyantra` (1,2M), vhost
  `try_files $uri $uri.html $uri/ =404` (salinan vhost lama di
  `/root/dyantra.id.pre-static-20261230/`).
  Sertifikat lama kedaluwarsa karena membundel domain mati
  (`afiandp.com` NXDOMAIN, tanpa DNS); diganti sertifikat baru khusus
  `dyantra.id` + `www.dyantra.id`, valid s.d. 2027-03-30.
  Vhost `afiandp.com` memakai file cert yang sama tetapi domainnya
  tak terjangkau DNS — di luar lingkup Dyantra, tak disentuh.
  Smoke test: 7 rute 200, 1 rute tak dikenal 404.
- `README.md` dan `DEPLOYMENT.md` diperbarui dengan path terverifikasi.

## 6. Fase 1–2 selesai: backup + verifikasi (2026-12-30)
- Artefak di `/root/dyantra-backup-20261230/` (mode 700):
  `dyantra-files.tar.gz` (464.962.878 byte),
  `dyantra_db.sql.gz` (2.158.544 byte, dari 22.526.734 byte SQL),
  vhost `dyantra.id`, `SHA256SUMS`. Tanpa file `.py`/`.sh`/`.bak`.
- Diunduh ke `C:\Users\afian\Dyantra\backup\`; ukuran dan SHA-256
  lokal cocok dengan manifest VPS untuk ketiga file.
- Arsip lolos `tar -tzf` (24.454 entri, termasuk `wp-config.php`
  dan 3.418 entri uploads). Dump 66 tabel prefix `dyantra`,
  lolos restore rehearsal ke DB sementara lalu di-drop bersih.
- Rincian di `backup/MANIFEST.md`. Temuan: sertifikat TLS
  `dyantra.id` kedaluwarsa 2026-11-16.

## 7. Fase 3–4: persetujuan + pembersihan file (2026-12-30)
- Pemilik proyek menyetujui: hapus file saja, database dipertahankan.
- Tidak ada symlink di docroot (cek `find -type l` kosong).
- `/var/www/dyantra` dikosongkan (`find -mindepth 1 -delete`);
  direktori dipertahankan milik www-data untuk root vhost.
- Verifikasi pasca-hapus: tetangga di `/var/www/` utuh,
  `dyantra_db` utuh 66 tabel, vhost dan sertifikat tak disentuh.
- Tidak ada file `.py`/`.sh`/`.bak`/sementara yang dibuat;
  salinan backup `/root/dyantra-backup-20261230/` dipertahankan
  sebagai cadangan kedua.
