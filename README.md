# UMKM Padukuhan Salakan, Potorono

Direktori React, React Router, dan Tailwind CSS. Pencarian dan filter berjalan di browser tanpa backend.

## Data usaha

Ubah `src/businesses.ts` untuk mengganti data contoh dengan data yang sudah diverifikasi. Foto disimpan di `public/images`. Gunakan koordinat `lintang,bujur` untuk pin usaha dan nomor WhatsApp internasional tanpa tanda `+` (misalnya awalan `62`). Selama alamat dan koordinat kosong, peta menampilkan area Padukuhan Salakan, bukan lokasi usaha. Tombol WhatsApp menampilkan pemberitahuan selama nomor kosong.

Isi `contactLinks.whatsapp` untuk nomor bersama pada tombol Hubungi dan `contactLinks.mapsUrl` untuk tautan berbagi Google Maps area Salakan. Jika kontak berbeda per usaha, isi `whatsapp` dan `mapsUrl` pada opsi entri usaha terkait. Tautan berbagi dipakai untuk tombol Buka Google Maps; peta tertanam tetap mengikuti alamat atau koordinat.

## Deploy

Jalankan `pnpm install --frozen-lockfile` lalu `pnpm build`. Publikasikan folder `dist` di Vercel atau Netlify; konfigurasi untuk membuka tautan detail secara langsung sudah disertakan. Untuk hosting statis lain, atur agar permintaan ke rute yang bukan berkas diarahkan ke `index.html`. Aplikasi menampilkan halaman 404 untuk rute yang tidak dikenal.
