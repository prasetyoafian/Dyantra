# Lanjutkan Percakapan Dyantra

> Tempel isi blok perintah di bawah ke terminal untuk melanjutkan
> pekerjaan dari titik terakhir (30 Des 2026, deploy fase 1 tayang).

## Cara lanjut tercepat

Buka terminal di folder ini lalu jalankan:

```text
muse
```

Lalu tempel prompt ini di chat yang baru:

```text
Baca LANJUTKAN.md ini sampai habis, lalu lanjutkan pekerjaan Dyantra
dari bagian "Posisi terakhir" tanpa mengulang yang sudah selesai.
Patuhi AGENTS.md. Bahasa: Indonesia.
```

Catatan: ID sesi chat ini `01a2c6e5-1ce6-7bd0-82e2-def5b63798f8`.
Jika CLI mendukung `muse --resume <id>`, pakai itu agar konteks
penuh terbawa; jika tidak, prompt tempel di atas sudah cukup karena
semua status tercatat di repo (TASKS.md + AUDIT_FASE0.md).

## Posisi terakhir (terverifikasi)

- `https://dyantra.id/` **tayang 200**: export statis Next.js 16.5.3 +
  React 19.3.1 (14 rute) di `/var/www/dyantra` (1,2 MB).
- Build (`npm run build`) dan lint (`npm run lint`) hijau.
- TLS baru khusus `dyantra.id` + `www.dyantra.id`, valid s.d.
  2027-03-30. Salinan vhost lama:
  `/root/dyantra.id.pre-static-20261230/`.
- Smoke test produksi: 7 rute 200, rute tak dikenal 404.
- Backup lengkap di `C:\Users\afian\Dyantra\backup\` + `backup/MANIFEST.md`
  (file 465 MB, dump `dyantra_db` 66 tabel — keduanya terverifikasi).
- `dyantra_db` di VPS **dipertahankan** (66 tabel utuh).
- Repo `git@github.com:prasetyoafian/Dyantra.git`, branch `main`,
  commit terakhir `20a360e`. Tanpa force-push.

## Keputusan mengikat (jangan dilanggar)

1. Folder Dyantra = `/var/www/dyantra`. Proyek tetangga
   (`afiandp`, `esgupdate`, `irentaljogja`, dll.) **dilarang disentuh**.
   `esgupdate.id` = proyek lain (web berita).
2. ESG Platform = **tautan submenu** (menu Produk), bukan `/esgplatform`.
3. Hanya konten Indonesia terverifikasi yang dipublikasikan
   (7 portofolio, 3 artikel, 2 tim). Demo tema/testimoni demo dilarang.
4. Folder terpisah, bukan monorepo. 1 file kode maks 500 baris.
5. Versi: Next 16.5.3, React 19.3.1, TS 6.0.3 (TS 7 merusak lint),
   `@types/node` lini 22. Semua sudah terbaru per 30 Des 2026.
6. Aksi destruktif & aktivasi produksi = persetujuan eksplisit dulu.

## Pekerjaan berikut (belum dikerjakan)

1. Backend Rust + API contract (inquiry/konten).
2. PostgreSQL + migrasi dari `dyantra_db` + backup policy.
3. Formulir kontak interaktif (backend menyusul).
4. Target hosting + batas autentikasi tautan submenu ESG Platform.
5. Naik ke `next start` + API saat backend siap (saat ini statis).
6. Perpanjangan TLS berikutnya sebelum 30 Mar 2027.
7. `TASKS.md` Fase 5–6: beberapa item masih `[ ]` — kerjakan berurutan.
