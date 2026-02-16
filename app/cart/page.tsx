"use client";

import { useEffect, useState } from "react";
import CartItem from "./CartItem";
import Link from "next/link";
import Navbar from "../component/Navbar";
import Footer from "../component/Footers";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");

    // 🔥 PERBAIKAN DI SINI:
    // Kita pastikan semua data punya field 'quantity', bukan 'qty'
    const normalized = data.map((item: any) => ({
      ...item,
      // Cek 'quantity', kalau gak ada cek 'qty', kalau gak ada set 1
      quantity: Number(item.quantity || item.qty || 1),
      price: Number(item.price),
    }));

    setCart(normalized);
    // Simpan ulang agar format di localStorage langsung rapi (pakai quantity)
    localStorage.setItem("cart", JSON.stringify(normalized));
  }, []);

  const updateCart = (items: any[]) => {
    setCart(items);
    localStorage.setItem("cart", JSON.stringify(items));

    // Trigger event agar komponen lain (misal navbar count) tau ada update
    window.dispatchEvent(new Event("storage"));
  };

  const total = cart.reduce(
    // Gunakan 'quantity' di sini juga
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6">Cart</h1>
        {cart.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">Keranjang belanja kosong</p>
            <Link href="/" className="text-blue-600 underline mt-2 inline-block">
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <>
            {cart.map((item, index) => (
              <CartItem
                key={`${item.productId}-${index}`}
                item={item}
                cart={cart}
                updateCart={updateCart}
              />
            ))}

            <div className="mt-6 border-t pt-4 text-right">
              <p className="text-xl font-semibold mb-4">
                Total: Rp {total.toLocaleString("id-ID")}
              </p>

              <Link
                href="/checkout"
                className="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}