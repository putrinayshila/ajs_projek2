# ADJI JATI SULTHAN

## 1. Deskripsi Project

Adji Jati Sulthan merupakan aplikasi Backend REST API untuk mengelola produk ukiran kayu jati, stok produk, dan pesanan pelanggan.

Aplikasi ini dibuat untuk membantu proses pengelolaan produk dan pemesanan agar lebih terstruktur. Sistem memiliki dua jenis pengguna, yaitu Admin dan User.

## 2. Tujuan Project

- Mempermudah pengelolaan data produk ukiran kayu jati.
- Mempermudah pengelolaan stok produk.
- Mempermudah pelanggan dalam melakukan pemesanan.
- Mengelola data pesanan dan pembayaran uang muka (DP).

## 3. Teknologi yang Digunakan

- Node.js
- Express.js
- MySQL
- MySQL2
- dotenv
- JSON Web Token (JWT)
- Multer
- Postman
- Laragon

## 4. Fitur Aplikasi

### Admin
- Login sebagai Admin.
- Melihat seluruh data produk.
- Menambahkan produk.
- Mengubah data produk.
- Menghapus produk.
- Melihat data pesanan pelanggan.
- Mengelola pesanan.

### User
- Register akun.
- Login sebagai User.
- Melihat produk.
- Melakukan pemesanan.
- Mengunggah bukti pembayaran DP.

## 5. Persyaratan Instalasi

Sebelum menjalankan aplikasi, pastikan perangkat sudah memiliki:

1. Node.js dan npm.
2. MySQL.
3. Laragon.
4. Visual Studio Code.
5. Postman.

## 6. Cara Instalasi Project

### Langkah 1: Clone Repository

Buka terminal dan jalankan:

```bash
git clone https://github.com/putrinayshila/ajs_projek2.git
```

### Langkah 2: Masuk ke Folder Project

```bash
cd ajs_projek2
```

### Langkah 3: Install Dependencies

Jalankan perintah:

```bash
npm install
```

Perintah tersebut digunakan untuk menginstal seluruh package yang dibutuhkan oleh project berdasarkan package.json.

## 7. Konfigurasi Database MySQL

### Langkah 1: Menjalankan MySQL

1. Buka Laragon.
2. Klik Start All.
3. Pastikan MySQL sudah berjalan.

### Langkah 2: Membuat Database

1. Buka phpMyAdmin.
2. Buat database baru.
3. Gunakan nama database sesuai konfigurasi project.
4. Pastikan database sudah berhasil dibuat.

## 8. Konfigurasi Environment (.env)

Buat file `.env` di folder utama project, sejajar dengan `index.js`.

Contoh isi file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=nama_database
JWT_SECRET=isi_secret_key_sendiri
```

Keterangan:

- PORT: Port yang digunakan server.
- DB_HOST: Host database MySQL.
- DB_USER: Username database.
- DB_PASSWORD: Password database.
- DB_NAME: Nama database.
- JWT_SECRET: Secret key untuk autentikasi JWT.

Sesuaikan seluruh nilai dengan konfigurasi komputer masing-masing.

**Penting:** File `.env` tidak boleh diunggah ke GitHub karena berisi informasi rahasia.

## 9. Menjalankan Project

Setelah database dan environment selesai dikonfigurasi, jalankan:

```bash
npm start
```

Jika berhasil, terminal akan menampilkan:

```text
Server running di http://localhost:5000
Berhasil terhubung ke database MySQL!
```

## 10. Pengujian API Menggunakan Postman

Aplikasi dapat diuji menggunakan Postman.

Base URL:

```text
http://localhost:5000
```

Pengujian dilakukan dengan mengirimkan request sesuai endpoint yang tersedia pada folder routes.

Gunakan token JWT pada bagian Authorization untuk endpoint yang membutuhkan autentikasi.

## 11. Struktur Folder Project

```text
ajs_projek2/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── pesanan.controller.js
│   └── produk.controller.js
│
├── middleware/
│   ├── IsAdmin.js
│   ├── IsUser.js
│   ├── authorize.js
│   └── upload