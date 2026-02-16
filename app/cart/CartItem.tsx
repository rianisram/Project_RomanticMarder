"use client";

import Image from "next/image";

export default function CartItem({ item, cart, updateCart }: any) {
  
  // 👇 REVISI LOGIC: Gunakan 'color' (singular) untuk mencocokkan item
  const increaseQty = () => {
    const updated = cart.map((i: any) =>
      i.productId === item.productId &&
      (i.color === item.color || i.colors === item.colors) && // Cek color ATAU colors
      (i.size === item.size || i.sizes === item.sizes) // Cek size ATAU sizes
        ? { ...i, quantity: i.quantity + 1 }
        : i
    );
    updateCart(updated);
  };

  const decreaseQty = () => {
    if (item.quantity === 1) return;

    const updated = cart.map((i: any) =>
      i.productId === item.productId &&
      (i.color === item.color || i.colors === item.colors) && 
      (i.size === item.size || i.sizes === item.sizes)
        ? { ...i, quantity: i.quantity - 1 }
        : i
    );
    updateCart(updated);
  };

  const removeItem = () => {
    const filtered = cart.filter(
      (i: any) =>
        !(
          i.productId === item.productId &&
          (i.color === item.color || i.colors === item.colors) &&
          (i.size === item.size || i.sizes === item.sizes)
        )
    );
    updateCart(filtered);
  };

  return (
    <div className="flex gap-4 py-4 border-b">
      {/* IMAGE */}
      <div className="w-24 h-24 relative rounded overflow-hidden border">
        <Image
          src={item.image || "/placeholder.png"}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      {/* INFO */}
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-600">Rp {Number(item.price).toLocaleString("id-ID")}</p>

        <p className="text-sm text-gray-500 mt-1">
          {/* 👇 REVISI TAMPILAN: Tambahkan 'item.color' */}
          Warna: <b className="uppercase">{item.color || item.colors || "-"}</b> | Size: <b>{item.size || item.sizes || "-"}</b>
        </p>

        {/* QTY */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={decreaseQty}
            className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
          >
            -
          </button>
          <span className="w-8 text-center font-bold">{item.quantity}</span>
          <button
            onClick={increaseQty}
            className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>

      {/* REMOVE */}
      <button
        onClick={removeItem}
        className="text-red-500 text-sm self-start hover:underline"
      >
        Remove
      </button>
    </div>
  );
}