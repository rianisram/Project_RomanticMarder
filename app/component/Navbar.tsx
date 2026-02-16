"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [cartCount, setCartCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();

  // 1. FUNGSI UPDATE JUMLAH KERANJANG
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    // Hitung total item (misal: beli 2 baju + 1 celana = 3)
    const total = cart.reduce((acc: number, item: any) => acc + (Number(item.quantity) || 1), 0);
    setCartCount(total);
  };

  useEffect(() => {
    // Jalankan saat pertama kali load
    updateCartCount();

    // Dengarkan event "storage" (yang kita trigger dari tombol Add to Cart)
    window.addEventListener("storage", updateCartCount);
    
    // Cleanup saat pindah halaman
    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  // Tutup dropdown kalau pindah halaman
  useEffect(() => {
    setIsDropdownOpen(false);
  }, [pathname]);

  return (
    <nav className="bg-[#1a1a1a] text-white py-5 px-4 sticky top-0 z-50 shadow-md border-b border-white">
      <div className="max-h-screen mx-auto flex justify-between items-center py-1 px-1">
        
        {/* LOGO */}
        <Link href="/homepage" className="text-2xl font-black tracking-tighter uppercase">
          Romantic Marder
        </Link>

        {/* MENU TENGAH */}
        <div className="hidden md:flex gap-8 font-bold text-lg text-white">
          <Link href="/homepage" className="hover:text-white transition">Home</Link>
          <Link href="/about" className="hover:text-white transition">About</Link>
          <Link href="/shop" className="hover:text-white transition">Shop</Link>
        </div>

        {/* IKON KANAN */}
        <div className="flex items-center gap-6">
          
          {/* 🛒 CART ICON */}
          <Link href="/cart" className="relative group">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" 
              className="w-6 h-6 hover:text-gray-300 transition"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            
            {/* BADGE MERAH (ANGKA) */}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {/* 👤 USER ICON & DROPDOWN */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 hover:text-gray-300 transition focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              {/* Tampilkan nama user kecil di samping ikon jika login */}
              {status === "authenticated" && (
                <span className="text-xs font-bold truncate hidden sm:block">
                  {session.user?.name || "User"}
                </span>
              )}
            </button>

            {/* ISI MENU DROPDOWN */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-black rounded-lg shadow-xl overflow-hidden py-2 border border-gray-100 animate-in fade-in zoom-in duration-200">
                {status === "authenticated" ? (
                  <>
                    <div className="px-4 py-2 border-b mb-1">
                      <p className="text-xs text-gray-500">Login sebagai</p>
                      <p className="font-bold text-sm truncate">{session.user?.email}</p>
                    </div>
                    
                    {/* 👇 INI NAVIGASI RIWAYAT PESANAN */}
                    <Link href="/orders" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                      📦 Riwayat Pesanan
                    </Link>

                    {/* Link ke Lacak Pesanan (Opsional) */}
                    <Link href="/track" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                      🔍 Lacak Paket
                    </Link>

                    <button 
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 text-sm mt-1 border-t"
                    >
                      🚪 Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block px-4 py-2 hover:bg-gray-100 text-sm font-bold">
                      Login
                    </Link>
                    <Link href="/register" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                      Daftar Akun
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}