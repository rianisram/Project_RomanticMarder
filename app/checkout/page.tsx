"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useSession } from "next-auth/react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footers";

declare global {
  interface Window {
    snap: any;
  }
}

// 👇 DAFTAR ONGKIR PURA-PURA (SIMULASI)
const SHIPPING_RATES: any = {
  "JNE Reguler": 10000,
  "J&T Express": 12000,
  "SiCepat Halu": 15000,
  "Gojek Instant": 25000,
};

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [subtotal, setSubtotal] = useState(0); // Harga barang saja
  const [isProcessing, setIsProcessing] = useState(false);

  // 👇 STATE BARU UNTUK KURIR
  const [selectedCourier, setSelectedCourier] = useState(""); 
  const [shippingCost, setShippingCost] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // Cek Login
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  // Load Cart
  useEffect(() => {
    const rawItems = JSON.parse(localStorage.getItem("cart") || "[]");
    const cleanItems = rawItems.map((item: any) => ({
      ...item,
      price: Number(item.price) || 0,
      quantity: Number(item.quantity) || 1,
      size: item.size || "-",
    }));

    setCartItems(cleanItems);
    const sum = cleanItems.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
    setSubtotal(sum); // Simpan subtotal
    
    if (session?.user?.name) {
      setFormData(prev => ({ ...prev, name: session.user?.name || "" }));
    }
  }, [session]);

  // 👇 FUNGSI GANTI KURIR
  const handleCourierChange = (e: any) => {
    const courierName = e.target.value;
    setSelectedCourier(courierName);
    setShippingCost(SHIPPING_RATES[courierName] || 0); // Ambil harga dari daftar
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi Kurir
    if (!selectedCourier) {
      alert("Pilih jasa pengiriman dulu!");
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems,
          customerInfo: {
             ...formData,
             email: session?.user?.email
          }, 
          // 👇 KIRIM DATA KURIR KE BACKEND
          courier: selectedCourier,
          shippingCost: shippingCost
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Gagal: " + (data.message));
        setIsProcessing(false);
        return;
      }

      window.snap.pay(data.snapToken, {
        onSuccess: function (result: any) {
          localStorage.removeItem("cart");
          router.push(`/success?order_id=${result.order_id}`);
        },
        onPending: function (result: any) {
          localStorage.removeItem("cart");
          router.push(`/success?order_id=${result.order_id}`);
        },
        onError: function (result: any) {
          alert("Pembayaran Gagal!");
          setIsProcessing(false);
        },
        onClose: function () {
          setIsProcessing(false);
        }
      });

    } catch (error) {
      alert("Terjadi kesalahan sistem.");
      setIsProcessing(false);
    }
  };

  if (status === "loading") return <div className="p-20 text-center">Loading...</div>;
  if (status === "unauthenticated") return null; 

  // Hitung Total Akhir (Barang + Ongkir)
  const grandTotal = subtotal + shippingCost;

  return (
    <>
    <Navbar />
      <Script 
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />

      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* FORM KIRI */}
          <form onSubmit={handleCheckout} className="space-y-4">
            <h2 className="text-xl font-bold mb-4">Alamat Pengiriman</h2>
            <input name="name" placeholder="Nama Penerima" value={formData.name} required className="w-full border p-3 rounded" onChange={handleChange} />
            <input name="phone" placeholder="No. HP" required type="tel" className="w-full border p-3 rounded" onChange={handleChange} />
            <textarea name="address" placeholder="Alamat Lengkap" required className="w-full border p-3 rounded" rows={3} onChange={handleChange} />
            <div className="grid grid-cols-2 gap-4">
              <input name="city" placeholder="Kota" required className="w-full border p-3 rounded" onChange={handleChange} />
              <input name="postalCode" placeholder="Kode Pos" required className="w-full border p-3 rounded" onChange={handleChange} />
            </div>

            {/* 👇 PILIHAN KURIR BARU DI SINI */}
            <h2 className="text-xl font-bold mt-6 mb-2">Jasa Pengiriman</h2>
            <select 
              className="w-full border p-3 rounded bg-white" 
              value={selectedCourier} 
              onChange={handleCourierChange}
              required
            >
              <option value="">-- Pilih Kurir --</option>
              {Object.keys(SHIPPING_RATES).map((courier) => (
                <option key={courier} value={courier}>
                  {courier} (Rp {SHIPPING_RATES[courier].toLocaleString("id-ID")})
                </option>
              ))}
            </select>

            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-[#030917] text-white py-4 rounded font-bold mt-6 hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isProcessing ? "Memuat..." : `Bayar Rp ${grandTotal.toLocaleString("id-ID")}`}
            </button>
          </form>

          {/* RINGKASAN KANAN */}
          <div className="bg-gray-50 p-6 rounded h-fit">
            <h2 className="text-xl font-bold mb-4">Ringkasan Pesanan</h2>
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex justify-between mb-2 text-sm">
                <span>{item.name} x {item.quantity}</span>
                <span className="font-semibold">Rp {(item.price * item.quantity).toLocaleString("id-ID")}</span>
              </div>
            ))}
            
            <div className="border-t mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal Barang</span>
                <span>Rp {subtotal.toLocaleString("id-ID")}</span>
              </div>
              
              {/* 👇 TAMPILAN ONGKIR DI RINGKASAN */}
              <div className="flex justify-between text-gray-600">
                <span>Ongkos Kirim ({selectedCourier || "-"})</span>
                <span>Rp {shippingCost.toLocaleString("id-ID")}</span>
              </div>
              
              <div className="flex justify-between text-xl font-bold pt-2 border-t text-black">
                <span>Total Bayar</span>
                <span>Rp {grandTotal.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}