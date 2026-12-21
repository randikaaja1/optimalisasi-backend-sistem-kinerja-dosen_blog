# Dari Meja Magang

Blog statis berbahasa Indonesia tentang magang Sistem Informasi. Eleventy membuat HTML dari jurnal Markdown dan data halaman. Pembaca tidak memerlukan akun atau koneksi ke CMS.

## Pratinjau lokal

Gunakan Node.js 22 atau lebih baru:

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Eleventy (biasanya `http://localhost:8080`). `npm run build` menghasilkan situs di `_site/`.

## Terbitkan di GitHub Pages

1. Simpan sumber proyek ini di branch `main` repositori GitHub, termasuk `.github/workflows/pages.yml`, `.pages.yml`, dan `package-lock.json`. Untuk alamat utama, beri nama repositori `USERNAME.github.io`; nama lain menghasilkan alamat `https://USERNAME.github.io/NAMA-REPO/`.
2. Di **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
3. Jalankan **Actions → Terbitkan blog ke GitHub Pages → Run workflow**. Setelah itu, setiap perubahan di `main` membangun dan menerbitkan ulang situs. Tautan halaman dan media mengikuti alamat dasar repositori secara otomatis.

## Menulis lewat Pages CMS

Masuk ke [Pages CMS](https://app.pagescms.org/) dengan GitHub. Izinkan akses aplikasi ke repositori blog, lalu pilih repositori dan branch `main`. Menu yang tersedia:

- **Beranda:** atur judul dan foto sampul, lalu sunting kartu deskripsi. Di **Kartu isi magang**, tambahkan bagian sesuai kebutuhan dan isi judul serta isi setiap bagian. Semua bagian tampil dalam satu kartu mengikuti urutan di CMS. Judul di atas foto dan daftar bagian boleh dikosongkan.
- **Tampilan situs:** pilih **Foto latar** untuk semua halaman dan aktifkan atau matikan **Tampilkan grid**. Kosongkan foto untuk menggunakan latar putih. Pengaturan ini terpisah dari foto sampul Beranda.
- **Identitas situs:** atur judul situs yang tampil di samping logo dan di tab browser. Unggah hingga dua logo untuk kiri atas dan satu favicon. Jika favicon kosong, situs menggunakan ikon buku bawaan.
- **Tentang Saya:** nama, NIM, prodi, jurusan, fakultas, periode magang, foto opsional, dan deskripsi profil.
- **Jurnal Kegiatan:** buat satu entri per kegiatan. Isi judul, tanggal, minggu ke, topik, dan isi jurnal. Gunakan istilah topik yang sama agar filter mengelompokkannya.
- **Tentang Magang:** nama tempat, alamat, foto opsional, dan deskripsi kegiatan.

Entri terbaru menurut **tanggal kegiatan** menjadi sorotan Beranda. Menyimpan konten melalui CMS membuat perubahan di GitHub; tunggu workflow selesai untuk melihatnya di situs publik.

Empat jurnal awal dan profil adalah contoh pembelajaran. Ganti dengan pengalaman sendiri, lengkapi informasi instansi, lalu nonaktifkan penanda contoh pada entri yang sudah disesuaikan.

Lisensi foto arsip bawaan disertakan di `src/assets/images/LICENSE.txt` dan ikut diterbitkan bersama gambar.
