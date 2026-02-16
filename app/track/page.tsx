"use client";

import { useState } from "react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });

      const data = await res.json();

      if (res.ok) {
        setOrder(data);
      } else {
        setError(data.message || "Pesanan tidak ditemukan");
      }
    } catch (err) {
      setError("Gagal melacak pesanan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-8 min-h-[80vh]">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Lacak Paket</h1>
        <p className="text-gray-500">Masukkan Order ID untuk melihat posisi paketmu.</p>
      </div>

      {/* FORM PENCARIAN */}
      <form onSubmit={handleTrack} className="flex gap-2 mb-8 shadow-sm">
        <input 
          type="text" 
          placeholder="Contoh: ORD-176xxxx..." 
          className="flex-1 border border-gray-300 p-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-black"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-black text-white px-6 py-3 rounded-r-lg font-bold hover:bg-gray-800 disabled:bg-gray-400 transition"
        >
          {loading ? "..." : "Cari"}
        </button>
      </form>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-lg text-center mb-6 animate-pulse">
          ❌ {error}
        </div>
      )}

      {/* HASIL PENCARIAN */}
      {order && (
        <div className="bg-white border rounded-xl shadow-lg overflow-hidden animate-in fade-in zoom-in duration-300">
          
          {/* HEADER STATUS */}
          <div className="bg-gray-50 p-6 border-b flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Status Pesanan</p>
              <span className={`text-lg font-bold 
                ${order.paymentStatus === 'PAID' ? 'text-green-600' : 
                  order.paymentStatus === 'SHIPPED' ? 'text-blue-600' :
                  order.paymentStatus === 'PENDING' ? 'text-yellow-600' : 'text-red-600'}
              `}>
                {order.paymentStatus === 'PAID' ? 'LUNAS (Diproses)' : 
                 order.paymentStatus === 'SHIPPED' ? 'SEDANG DIKIRIM' :
                 order.paymentStatus}
              </span>
            </div>
            <div className="text-right">
               <p className="text-xs text-gray-500">Total Belanja</p>
               <p className="font-bold text-gray-800">Rp {order.total.toLocaleString("id-ID")}</p>
            </div>
          </div>

          {/* 📦 INFO PENGIRIMAN & RESI (FITUR BARU) */}
          <div className="p-6 border-b bg-blue-50/50">
            <h3 className="font-bold mb-3 text-blue-900 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
              Info Pengiriman
            </h3>
            
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-gray-500 mb-1">Jasa Ekspedisi</p>
                <p className="font-bold text-gray-800 text-lg">{order.courier || "Kurir Toko"}</p>
              </div>
              
              <div>
                <p className="text-gray-500 mb-1">Nomor Resi</p>
                {order.resi ? (
                  <div className="flex flex-col items-start">
                    <p className="font-mono font-bold text-lg text-gray-800 bg-white px-2 py-1 border rounded border-blue-200">
                      {order.resi}
                    </p>
                    <button 
                      onClick={() => {navigator.clipboard.writeText(order.resi); alert("Resi disalin!")}}
                      className="text-xs text-blue-600 hover:underline mt-1 font-medium"
                    >
                      Salin Resi
                    </button>
                  </div>
                ) : (
                  <p className="italic text-gray-400 text-sm mt-1">Belum ada resi</p>
                )}
              </div>
            </div>

            {/* Notifikasi jika barang sudah dikirim */}
            {order.paymentStatus === "SHIPPED" && (
              <div className="mt-4 p-3 bg-blue-100 text-blue-800 rounded text-sm flex gap-2 items-center">
                <span>🚚</span>
                Paket sedang dalam perjalanan menuju alamatmu.
              </div>
            )}
          </div>

          {/* DETAIL CUSTOMER */}
          <div className="p-6 border-b">
            <h3 className="font-bold mb-2 text-sm text-gray-800">Penerima</h3>
            <p className="text-gray-600">{order.customerName}</p>
            <p className="text-gray-500 text-sm mt-1">{order.customerAddress}</p>
            <p className="text-gray-500 text-sm">{order.customerPhone}</p>
          </div>

          {/* DAFTAR BARANG */}
          <div className="p-6 bg-gray-50">
            <h3 className="font-bold mb-4 text-sm text-gray-800">Rincian Barang</h3>
            <div className="space-y-3">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between text-sm border-b border-dashed border-gray-300 pb-2 last:border-0 last:pb-0">
                  <span className="text-gray-700">
                    <span className="font-bold text-black">{item.quantity}x</span> {item.product.name} (Size: {item.size || "-"})
                  </span>
                  <span className="font-medium text-gray-900">Rp {item.price.toLocaleString("id-ID")}</span>
                </div>
              ))}
            </div>
            
            {/* Rincian Ongkir */}
            <div className="flex justify-between text-sm mt-4 pt-4 border-t border-gray-300">
               <span className="text-gray-500">Ongkos Kirim</span>
               <span className="font-medium">Rp {order.shippingCost?.toLocaleString("id-ID") || 0}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}