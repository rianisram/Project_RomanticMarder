"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UpdateStatusButton({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleCheck = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/check-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        alert(`Status terbaru: ${data.newStatus}`);
        router.refresh(); // Refresh halaman otomatis biar status berubah
      } else {
        alert("Gagal update: " + data.message);
      }
    } catch (error) {
      alert("Error sistem");
    } finally {
      setIsLoading(false);
    }
  };

  if (currentStatus === "PAID") {
    return <span className="text-green-600 font-bold text-xs">✔ LUNAS</span>;
  }

  return (
    <button
      onClick={handleCheck}
      disabled={isLoading}
      className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded transition"
    >
      {isLoading ? "Cek..." : "🔄 Cek Status"}
    </button>
  );
}