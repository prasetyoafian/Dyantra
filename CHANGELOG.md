# Changelog — Dyantra

## 2026-12-30 — Koreksi alur backup dan deployment
- Menetapkan backup sistem Dyantra aktif di VPS sebagai langkah pertama sebelum pembersihan.
- Menetapkan transfer backup ke `C:\Users\afian\Dyantra\backup\` dan verifikasi checksum, arsip, serta dump database sebelum penghapusan.
- Menetapkan pembersihan instalasi WordPress dan file lama Dyantra di VPS hanya setelah backup terverifikasi dan persetujuan eksplisit.
- Menegaskan database lama tidak boleh dihapus secara asumtif karena mungkin diperlukan untuk migrasi data.
- Menambahkan larangan membuat file `.bak` dan kewajiban menghapus file sementara `.py`, `.sh`, patch, serta arsip sementara dari VPS setelah digunakan.
- Menegaskan agar resource proyek lain di VPS tidak terdampak.

## Catatan
Entri ini mencatat perubahan dokumentasi, bukan bukti bahwa backup, pembersihan, atau deployment sudah dilakukan.
