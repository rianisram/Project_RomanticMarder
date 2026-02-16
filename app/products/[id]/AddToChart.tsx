"use client";

import { useRouter } from "next/navigation";

export default function AddToCart({
  product,
  qty,
  colors,
  sizes,
}: {
  product: any;
  qty: number;
  colors?: string | null;
  sizes?: string | null;
}) {
  const router = useRouter();

  function validate() {
    if (!colors) {
      alert("Pilih warna terlebih dahulu");
      return false;
    }
    if (!sizes) {
      alert("Pilih ukuran terlebih dahulu");
      return false;
    }
    return true;
  }

  function handleAddToCart() {
    if (!validate()) return;

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0]?.url,
      colors,
      sizes,
      qty,
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Produk ditambahkan ke cart");
  }

  function handleCheckout() {
    if (!validate()) return;

    router.push(
      `/checkout?productId=${product.id}&color=${colors}&size=${sizes}&qty=${qty}`
    );
  }

  return (
    <div className="mt-6 flex gap-4">
      <button
        onClick={handleAddToCart}
        className="bg-gray-800 text-white px-6 py-3 rounded"
      >
        Tambah ke Cart
      </button>

      <button
        onClick={handleCheckout}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Checkout
      </button>
    </div>
  );
}
