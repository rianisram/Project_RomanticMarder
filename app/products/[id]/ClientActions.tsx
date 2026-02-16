"use client";

import { useState } from "react";

export default function ClientActions({ product }: { product: any }) {
  // 1. AMBIL WARNA
  // Prioritas: field color -> field colors -> Default
  const fixedColor = product.color || product.colors || "Standard"; 

  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);

  const handleAddToCart = () => {
    if (!size) {
      alert("Harap pilih ukuran (Size) terlebih dahulu!");
      return;
    }

    // 2. DATA YANG DIKIRIM KE STORAGE
    const itemToAdd = {
      productId: product.id, // Pastikan ID unik
      name: product.name,
      price: Number(product.price),
      image: product.images?.[0]?.url,
      
      // KUNCI UTAMA: Field ini harus bernama 'color'
      color: fixedColor, 
      
      size: size,
      quantity: qty,
    };

    // 3. SIMPAN KE LOCAL STORAGE
    // Ambil data lama
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    
    // Cek duplikat (opsional, biar rapi)
    const existingItemIndex = existingCart.findIndex((item: any) => 
      item.productId === itemToAdd.productId && 
      item.size === itemToAdd.size &&
      item.color === itemToAdd.color
    );

    if (existingItemIndex > -1) {
      // Kalau barang sudah ada, tambah quantity aja
      existingCart[existingItemIndex].quantity += qty;
    } else {
      // Kalau barang baru, push
      existingCart.push(itemToAdd);
    }

    // Simpan balik
    localStorage.setItem("cart", JSON.stringify(existingCart));
    
    // Trigger update agar Navbar/Cart berubah real-time
    window.dispatchEvent(new Event("storage"));
    
    alert("Berhasil masuk keranjang!");
  };

  return (
    <div className="space-y-6">
      {/* TAMPILAN SIZE */}
      <div>
        <p className="font-bold mb-2 text-sm">Pilih Ukuran:</p>
        <div className="flex gap-2">
          {["S", "M", "L", "XL"].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`w-12 h-12 border flex items-center justify-center text-sm font-medium transition-all rounded-md ${
                size === s
                  ? "border-black bg-black text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:border-gray-800"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* JUMLAH & TOMBOL */}
      <div className="flex gap-4 items-center pt-4 border-t border-gray-100 mt-4">
        <div className="flex items-center border border-gray-300 rounded-md">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-gray-100">-</button>
            <span className="px-3 font-medium">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-gray-100">+</button>
        </div>

        <button 
            onClick={handleAddToCart}
            className="bg-black text-white px-8 py-3 font-bold rounded-md hover:bg-gray-800 flex-1 transition-colors"
        >
            + Keranjang
        </button>
      </div>
    </div>
  );
}