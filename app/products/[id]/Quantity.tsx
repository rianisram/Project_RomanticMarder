"use client";

import { useState } from "react";

type Props = {
  stock: number;
  onChange: (qty: number) => void;
};

export default function Quantity({ stock, onChange }: Props) {
  const [qty, setQty] = useState(1);

  const handleChange = (value: number) => {
    if (value > stock) return;
    setQty(value);
    onChange(value);
  };

  return (
    <div className="mt-4">
      <label className="block mb-1 font-medium">Jumlah</label>
      <input
        type="number"
        min={1}
        max={stock}
        value={qty}
        onChange={(e) => handleChange(Number(e.target.value))}
        className="border px-3 py-2 w-24 rounded"
      />
      <p className="text-sm text-gray-500 mt-1">
        Stok tersedia: {stock}
      </p>
    </div>
  );
}
