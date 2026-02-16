"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react"; // Diperlukan untuk useSearchParams di Next.js baru

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id"); // Midtrans otomatis kirim ini

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        {/* Ikon Sukses */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">Pembayaran Berhasil!</h1>
        <p className="text-gray-500 mb-6">Terima kasih telah berbelanja.</p>

        <div className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300 mb-6">
          <p className="text-xs text-gray-500 uppercase mb-1">Order ID</p>
          <p className="text-lg font-mono font-bold text-gray-800">{orderId || "-"}</p>
        </div>

        <div className="space-y-3">
          <Link 
            href="/homepage"
            className="block w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
          >
            Kembali Belanja
          </Link>
          
          {/* Opsional: Jika nanti kamu buat fitur Cek Pesanan User */}
          {/* <Link href="/orders" className="block w-full text-gray-600 py-3 rounded-lg font-medium hover:bg-gray-100">
            Lihat Pesanan Saya
          </Link> */}
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}