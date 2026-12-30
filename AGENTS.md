# AGENTS.md — Aturan Kerja Proyek Dyantra

## Tujuan
Dyantra menjalani **full refactoring** dari sistem produksi saat ini menuju arsitektur baru dengan Next.js sebagai frontend, Rust sebagai backend, dan PostgreSQL sebagai database. Ini bukan sekadar penambahan fitur pada WordPress.

## Aturan wajib
1. Audit source code, database, konfigurasi, dan perilaku website produksi sebelum menetapkan implementasi.
2. **Backup sistem Dyantra yang sedang berjalan di VPS terlebih dahulu**, kemudian unduh backup ke PC lokal dan verifikasi hasilnya.
3. Jangan menghapus, mengosongkan, menimpa, atau mengubah instalasi produksi sebelum backup lokal dinyatakan lengkap dan dapat dibaca.
4. Setelah backup terverifikasi, barulah instalasi WordPress dan file lama Dyantra di VPS boleh dikosongkan sesuai rencana migrasi. Pastikan target path dan database benar-benar milik Dyantra, bukan proyek lain.
5. Jangan melakukan penghapusan atau deployment produksi secara otomatis. Tindakan destruktif dan aktivasi produksi memerlukan persetujuan eksplisit pemilik proyek setelah rencana dan target ditampilkan.
6. Jangan membuat file `.bak`. Jangan meninggalkan file patch, `.py`, `.sh`, dump sementara, arsip sementara, atau kredensial di VPS. Jika file sementara terpaksa dibuat di VPS, hapus segera setelah proses selesai dan verifikasi penghapusannya.
7. Jangan menyimpan secret, password, private key, token, atau data pribadi ke Git, dokumentasi, log, maupun output terminal.
8. Setiap tugas logis yang selesai harus diuji, ditinjau diff-nya, lalu di-commit ke Git. Jangan mengklaim commit atau deployment berhasil tanpa verifikasi.
9. Jangan mengubah proyek lain di VPS. Identifikasi layanan, virtual host, database, direktori, cron, dan proses yang berbagi resource sebelum perubahan.
10. Pertahankan kemampuan rollback dari backup lokal. Jangan menghapus backup lokal setelah deployment.

## Stack target
- Frontend: Next.js.
- Backend: Rust.
- Database: PostgreSQL.
- ESG Platform: evaluasi integrasi di `https://dyantra.id/esgplatform`; tentukan strategi reverse proxy, routing, autentikasi, dan deployment berdasarkan audit source aktual.

## Urutan kerja yang tidak boleh dilompati
1. Inventaris dan audit read-only.
2. Backup VPS lengkap.
3. Unduh backup ke `C:\Users\afian\Dyantra\backup\`.
4. Verifikasi ukuran, checksum, arsip, dan hasil dump database.
5. Dokumentasikan hasil backup dan persetujuan penghapusan.
6. Bersihkan instalasi WordPress/file lama Dyantra di VPS secara terarah.
7. Deploy stack baru ke lingkungan target.
8. Uji staging/health check, migrasi data yang disetujui, smoke test, dan observabilitas.
9. Aktivasi produksi setelah persetujuan eksplisit.

## Git
Remote yang diharapkan: `git@github.com:prasetyoafian/Dyantra.git`. Periksa remote aktual sebelum push. Jangan force-push dan jangan memasukkan backup, secret, atau data produksi ke repository.
