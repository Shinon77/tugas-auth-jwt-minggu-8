# Proyek Autentikasi JWT dengan RBAC (Tugas Minggu 8)
### Nama: Muhammad Aryan Fathurrahman
### NIM: F1D022069

Ini adalah proyek untuk mata kuliah Pemrograman WEB Lanjut (PWL) yang mengimplementasikan sistem autentikasi dan otorisasi backend menggunakan Node.js, Express.js, dan JSON Web Token (JWT).

Proyek ini mencakup implementasi dasar dari modul dan improvisasi berupa **Role-Based Access Control (RBAC)**.

## Fitur Utama

### Fitur Dasar (Sesuai Modul)
* **Registrasi Pengguna:** `POST /auth/register` - Menerima `username` dan `password`, menyimpan *password* yang di-*hash* menggunakan `bcrypt`.
* **Login Pengguna:** `POST /auth/login` - Memverifikasi kredensial dan mengembalikan token JWT yang berlaku selama 1 jam.
* **Middleware Autentikasi:** `authenticateToken` - Melindungi rute dan memastikan hanya pengguna yang sudah *login* (memiliki token valid) yang dapat mengakses.
* **Rute Terlindungi:** `GET /cars` - Contoh rute yang hanya bisa diakses oleh pengguna yang sudah *login*.

### Fitur Improvisasi (Role-Based Access Control)
* **Database:** Tabel `users` memiliki kolom `role` dengan tipe `ENUM('admin', 'user')`, default-nya adalah 'user'.
* **Token JWT Diperkaya:** Token yang dibuat saat *login* sekarang menyertakan `role` pengguna di dalam *payload*-nya.
* **Middleware Otorisasi:** `checkRole` - Sebuah *middleware* baru yang memeriksa apakah `req.user.role` (dari token) sesuai dengan peran yang dibutuhkan (misal: `checkRole('admin')`).
* **Rute Khusus Admin:** Rute `POST /cars` (untuk membuat mobil baru) sekarang dilindungi oleh `authenticateToken` dan `checkRole('admin')`. Ini berarti:
    * Pengguna **'user'** biasa hanya bisa `GET /cars`.
    * Pengguna **'admin'** bisa `GET /cars` dan `POST /cars`.

## Teknologi yang Digunakan
* Node.js
* Express.js
* MySQL (dijalankan via XAMPP)
* `jsonwebtoken` (untuk membuat dan verifikasi token JWT)
* `bcrypt` (untuk *hashing* password)
* `dotenv` (untuk mengelola *environment variables*)
* `mysql2` (sebagai *driver* koneksi MySQL)

## Cara Menjalankan Proyek

1.  **Clone repositori ini:**
    ```bash
    git clone [LINK_GITHUB_ANDA]
    cd [NAMA_FOLDER_ANDA]
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Setup Database:**
    * Pastikan server MySQL (XAMPP) Anda berjalan.
    * Buat database baru di phpMyAdmin dengan nama `db_auth_minggu8`.
    * Jalankan query SQL berikut untuk membuat tabel `users`:
        ```sql
        CREATE TABLE users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(100) UNIQUE,
          password VARCHAR(255),
          role ENUM('admin', 'user') NOT NULL DEFAULT 'user'
        );
        ```

4.  **Buat file `.env`:**
    * Buat file bernama `.env` di *root* proyek dan isi dengan konfigurasi Anda:
        ```env
        DB_HOST=localhost
        DB_USER=root
        DB_PASSWORD=
        DB_NAME=db_auth_minggu8
        JWT_SECRET=ini_adalah_secret_key_yang_sangat_rahasia
        ```

5.  **Jalankan server:**
    ```bash
    npm start
    ```
    Server akan berjalan di `http://localhost:3000`.

## Hasil Pengujian Postman

Berikut adalah bukti *screenshot* dari semua pengujian *endpoint* yang telah dilakukan.

---

### 1. Registrasi Pengguna Baru (Berhasil)
* **Endpoint:** `POST /auth/register`
* **Hasil:** Status 201 Created

![Registrasi Sukses](./screenshot/register_sukses.png)

---

### 2. Login Pengguna (Berhasil)
* **Endpoint:** `POST /auth/login`
* **Hasil:** Status 200 OK dan mendapatkan token JWT.

![Login Sukses](./screenshot/login_sukses.png)

---

### 3. Tes Rute Terlindungi (GET /cars)

**Gagal (Tanpa Token)**
* **Endpoint:** `GET /cars`
* **Hasil:** Status 401 Unauthorized.

![Gagal 401](./screenshot/gagal_tanpa_token.png)

**Berhasil (Dengan Token 'user')**
* **Endpoint:** `GET /cars`
* **Hasil:** Status 200 OK dan mendapatkan data mobil.

![Sukses 200](./screenshot/sukses_get_cars.png)

---

### 4. Tes Fitur Improvisasi (POST /cars)

**Gagal (Role 'user' Dilarang)**
* **Endpoint:** `POST /cars`
* **Otorisasi:** Menggunakan token dari *user* dengan *role* 'user'.
* **Hasil:** Status 403 Forbidden.

![Gagal 403](./screenshot/gagal_role_user.png)

**Berhasil (Role 'admin' Diizinkan)**
* **Catatan:** *Role* *user* diubah manual di phpMyAdmin menjadi 'admin', lalu *login* ulang untuk mendapat token 'admin'.
* **Endpoint:** `POST /cars`
* **Otorisasi:** Menggunakan token 'admin' yang baru.
* **Hasil:** Status 201 Created.

![Sukses 201](./screenshot/sukse_role_admin.png)