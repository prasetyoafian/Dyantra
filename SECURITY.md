# SECURITY — Dyantra

## Prinsip
- Least privilege untuk akun OS, database, aplikasi, dan deployment.
- Secret dikelola melalui environment/secret manager dan tidak masuk Git.
- Backup terenkripsi saat disimpan/ditransfer jika mengandung data sensitif.
- Akses backup dibatasi; hindari direktori web-public.
- Audit dan deployment produksi harus dapat ditelusuri.

## Perlindungan backup
- Backup database dan file produksi harus disimpan di lokasi dengan permission terbatas.
- Gunakan transfer terenkripsi (misalnya SSH/SFTP).
- Buat checksum SHA-256 untuk integritas; checksum bukan pengganti enkripsi.
- Jangan menaruh dump database, arsip backup, `.env`, private key, atau token di repository.
- Jangan menaruh backup pada document root atau folder yang dapat diakses HTTP.
- Simpan salinan backup terverifikasi di PC lokal sebelum pembersihan VPS.

## Pembersihan VPS
- Verifikasi hostname, user, path, database, dan virtual host sebelum tindakan destruktif.
- Gunakan daftar path eksplisit; hindari wildcard atau perintah rekursif yang targetnya belum diverifikasi.
- Jangan menghapus konfigurasi global atau resource yang digunakan proyek lain.
- Database lama hanya boleh dihapus setelah keputusan migrasi dan persetujuan terpisah.
- Hapus file sementara `.py`, `.sh`, patch, dan arsip setelah digunakan; verifikasi tidak tertinggal.
- Tidak membuat file `.bak`.

## Deployment
- Gunakan user service non-root bila memungkinkan.
- Pisahkan kredensial runtime dari source code.
- Batasi port backend agar tidak terekspos publik tanpa kebutuhan.
- Terapkan TLS, security headers, rate limiting, validasi input, dan logging tanpa secret.
- Terapkan backup PostgreSQL berkala dan uji restore.

## Catatan audit
Kontrol keamanan final harus ditetapkan setelah inspeksi source, konfigurasi VPS, alur autentikasi, integrasi, dan model data aktual. Jangan mengklaim sistem aman hanya berdasarkan dokumen ini.
