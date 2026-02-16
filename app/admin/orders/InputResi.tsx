"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InputResi({ orderId, status, existingResi }: any) {
  const router = useRouter();
  const [resi, setResi] = useState(existingResi || "");
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Jika status belum PAID, jangan tampilkan apa-apa (belum boleh kirim)
  if (status === "PENDING" || status === "FAILED") return null;

  const handleSubmit = async () => {
    if (!resi) return alert("Masukkan nomor resi dulu!");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/orders/update-resi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, resi }),
      });

      if (res.ok) {
        alert("Barang berhasil dikirim!");
        setIsEditing(false);
        router.refresh();
      } else {
        alert("Gagal update resi");
      }
    } catch (err) {
      alert("Error sistem");
    } finally {
      setLoading(false);
    }
  };

  // Tampilan Jika Sudah Dikirim (SHIPPED)
  if (status === "SHIPPED" && !isEditing) {
    return (
      <div className="text-sm">
        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded font-bold text-xs">
          🚚 SHIPPED
        </span>
        <div className="mt-1 text-gray-600 font-mono text-xs">
          Resi: {existingResi}
        </div>
        <button 
          onClick={() => setIsEditing(true)} 
          className="text-[10px] text-gray-400 underline mt-1"
        >
          Edit Resi
        </button>
      </div>
    );
  }

  // Tampilan Input Resi (Muncul saat status PAID atau saat Edit)
  return (
    <div className="flex flex-col gap-2 mt-2">
      <input
        type="text"
        placeholder="Input No. Resi..."
        className="border p-1 text-sm rounded w-32"
        value={resi}
        onChange={(e) => setResi(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white text-xs py-1 px-2 rounded hover:bg-gray-800"
      >
        {loading ? "Simpan..." : "Kirim Barang"}
      </button>
      {isEditing && (
        <button onClick={() => setIsEditing(false)} className="text-xs text-red-500">Batal</button>
      )}
    </div>
  );
}