# Romantic Marder | Full-Stack E-Commerce Platform

![Banner Image](public/assets/Banner1.png)
![Banner Image](public/assets/Banner2.png)

## 📖 Overview
**Romantic Marder** adalah platform e-commerce fashion modern yang dibangun untuk menangani transaksi jual-beli pakaian dengan performa tinggi. Proyek ini dikembangkan dengan pendekatan **Full-Stack** menggunakan **Next.js 14 (App Router)** untuk memastikan SEO yang optimal dan pengalaman pengguna yang lancar.

Website ini mencakup fitur manajemen produk, keranjang belanja (cart) dengan logic varian (warna atau ukuran), autentikasi user, serta integrasi pembayaran otomatis menggunakan **Midtrans Gateway**.

🔗 **Live Demo Website:** [https://drive.google.com/drive/folders/16HB4-2UJfFlt7N1SWPqT4aKAbLgd_Cg8?usp=sharing](https://drive.google.com/drive/folders/16HB4-2UJfFlt7N1SWPqT4aKAbLgd_Cg8?usp=sharing)

💻 **Repository:** [https://github.com/rianisram/Project_RomanticMarder.git](https://github.com/rianisram/Project_RomanticMarder.git)

---

## 🛠 Tech Stack

### Frontend
* **Framework:** Next.js 15 (App Router, Server Components)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **State Management:** React Hooks & Local Storage (untuk Cart)

### Backend & Database
* **Database:** MySQL
* **ORM:** Prisma
* **API:** Next.js API Routes
* **Payment Gateway:** Midtrans Snap Integration

---

## ✨ Fitur Unggulan

### 1. Dynamic Product Catalog
Menggunakan **Server-Side Rendering (SSR)** untuk mengambil data produk dari database MySQL. Halaman detail produk (`/product/[id]`) dirender di server untuk kecepatan dan SEO.

### 2. Advanced Cart System
Fitur keranjang belanja yang kompleks di mana user dapat memilih varian spesifik:
* Logic penanganan **Warna** dan **Ukuran** (Size) yang dinamis.
* Penyimpanan data keranjang persisten menggunakan **Local Storage**.
* Validasi stok real-time (Tersedia/Habis).

### 3. Secure Checkout & Payment
Integrasi penuh dengan **Midtrans Payment Gateway**.
* User mendapatkan ID Order unik (Seperti: `ORD-1768...`).
* Status pembayaran (Pending/Success/Failed) terupdate otomatis.

### 4. Admin & Database Management
* Skema database relasional yang kuat (User -> Orders -> OrderItems).
* Manajemen data user dan produk via API admin.

---

## 📸 Screenshots

| Product Detail | Shopping Cart |
|:---:|:---:|
| ![Product Detail](public/assets/DetailProduct.png) | ![Cart Page](public/assets/Cart.png) |
| *Menampilkan varian warna & status stok* | *Logic kalkulasi harga & quantity* |

| Checkout Process | Database Schema |
|:---:|:---:|
| ![Checkout](public/assets/Checkout.png) | ![MySQL Workbench](public/assets/mysql_workbench.png) |
| *Integrasi Midtrans* | *Relasi Tabel Prisma* |

---

## 🧠 Tantangan & Pembelajaran (Technical Challenges)

Selama pengembangan, salah satu tantangan terbesar adalah **State Management pada Keranjang Belanja**.
* **Masalah:** Mengelola item yang sama tetapi memiliki varian berbeda (contoh: Kaos Putih Size S vs Kaos Putih Size M).
* **Solusi:** Membuat logika custom pada `ClientActions` dan `CartItem` untuk memvalidasi uniknya kombinasi `productId + color + size`, bukan hanya `productId` saja.

Tantangan lainnya adalah menangani **Relasi Database (Foreign Key Constraints)** saat menghapus data user atau order di MySQL, yang diatasi dengan struktur `ON DELETE CASCADE` atau manajemen query yang tepat di Prisma.

---

## 🚀 Cara Menjalankan Project (Run Locally)

1. **Clone repository**
   ```bash
   git clone [https://github.com/rianisram/Project_RomanticMarder.git](https://github.com/rianisram/Project_RomanticMarder.git)
