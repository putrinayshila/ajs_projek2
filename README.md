# Adji Jati Sulthan

## 1. Deskripsi Project
Adji Jati Sulthan merupakan aplikasi Backend REST API untuk mengelola penjualan produk ukiran kayu jati.

Aplikasi ini menyediakan fitur pengelolaan produk, stok, pesanan, serta autentikasi pengguna dengan hak akses Admin dan User.

## 2. Teknologi yang Digunakan
- Node.js
- Express.js
- MySQL
- Sequelize / MySQL2 (sesuaikan dengan konfigurasi project)
- JSON Web Token (JWT)
- Multer

## 3. Fitur Aplikasi
- Register dan Login pengguna.
- Autentikasi menggunakan JWT.
- Hak akses Admin dan User.
- Melihat data produk.
- Menambahkan, mengubah, dan menghapus produk.
- Mengelola pesanan pelanggan.
- Upload bukti pembayaran DP.

## 4. Persyaratan Instalasi
Sebelum menjalankan project, pastikan sudah menginstal:
- Node.js dan npm.
- MySQL.
- Laragon (untuk menjalankan database MySQL).
- Postman (untuk menguji API).

## 5. Cara Instalasi dan Menjalankan Project

### Langkah 1: Clone Repository

```bash
git clone https://github.com/putrinayshila/ajs_projek2.git
```

### Langkah 2: Masuk ke Folder Project

```bash
cd ajs_projek2
```

### Langkah 3: Install Dependencies

```bash
npm install
```

### Langkah 4: Konfigurasi Database

1. Jalankan MySQL melalui Laragon.
2. Buka phpMyAdmin.
3. Buat database sesuai nama database yang digunakan pada konfigurasi project.
4. Sesuaikan konfigurasi koneksi database pada file `.env` atau `config/db.js`.

### Langkah 5: Konfigurasi Environment

Buat file `.env` pada folder utama project.

Isi variabel environment sesuai kebutuhan pada kode project, seperti:
- PORT
- Konfigurasi database
- JWT_SECRET

Jangan membagikan file `.env` karena berisi informasi rahasia.

### Langkah 6: Jalankan Server

```bash
npm start
```

Jika berhasil, terminal akan menampilkan:

```text
Server running di http://localhost:5000
Berhasil terhubung ke database MySQL!
```

## 6. Pengujian API

API dapat diuji menggunakan Postman.

Base URL:

```text
http://localhost:5000
```

Gunakan endpoint sesuai konfigurasi pada folder `routes`.

## 7. Struktur Folder

```text
ajs_projek2/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── uploads/
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## 8. Repository GitHub

https://github.com/putrinayshila/ajs_projek2

Repository ini berisi source code lengkap dan riwayat commit pengembangan project Adji Jati Sulthan.