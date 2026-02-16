"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function OrderHistoryPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Jika belum login, tendang ke login
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/orders");
    }

    // Jika sudah login, ambil data
    if (status === "authenticated") {
      fetchOrders();
    }
  }, [status, router]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders/history");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error("Gagal ambil data", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || status === "loading") {
    return <div className="p-20 text-center">Memuat riwayat pesanan...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Riwayat Pesanan Saya</h1>

      {orders.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <p className="text-gray-500 mb-4">Kamu belum pernah belanja nih.</p>
          <Link href="/" className="bg-black text-white px-6 py-2 rounded font-bold">
            Mulai Belanja
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-xl overflow-hidden shadow-sm bg-white">
              {/* HEADER KARTU */}
              <div className="bg-gray-100 p-4 flex justify-between items-center border-b">
                <div>
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="font-mono font-bold text-sm">{order.orderNumber}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold 
                    ${order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-700' : 
                      order.paymentStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}
                  `}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              {/* ISI KARTU */}
              <div className="p-4">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center mb-2 last:mb-0">
                    <div>
                      <p className="font-semibold">{item.product?.name || "Produk dihapus"}</p>
                      <p className="text-xs text-gray-500">Size: {item.size} x {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">Rp {Number(item.price).toLocaleString("id-ID")}</p>
                  </div>
                ))}
              </div>

              {/* FOOTER KARTU */}
              <div className="p-4 border-t flex justify-between items-center bg-gray-50">
                <div>
                   <p className="text-xs text-gray-500">Total Belanja</p>
                   <p className="font-bold text-lg">Rp {order.total.toLocaleString("id-ID")}</p>
                </div>
                
                {/* Tombol Bayar Ulang (Hanya jika masih Pending) */}
                {order.paymentStatus === "PENDING" && (
                   <button 
                     onClick={() => router.push(`/checkout?retry=${order.orderNumber}`)} // Opsional: logika retry bayar
                     className="text-blue-600 text-sm font-bold hover:underline"
                   >
                     Bayar Sekarang &rarr;
                   </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}