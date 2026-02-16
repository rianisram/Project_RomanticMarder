"use client";

import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import ProductCard from "../component/ProductCard";
import Footer from "../component/Footers";
import Link from "next/link"; // Tambahan untuk link "View All"

const images = [
  "/assets/BG 2.png",
  "/assets/bg3.png",
  "/assets/popos2b.png",
];

export default function Homepage() {
  const [index, setIndex] = useState(0);
  const [products, setProducts] = useState<any[]>([]);

  // ===== CAROUSEL =====
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // ===== FETCH PRODUCTS =====
  useEffect(() => {
    fetch("/api/admin/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        console.log("PRODUCTS:", data);
        setProducts(data);
      });
  }, []);

  return (
    <main className="bg-white min-h-screen selection:bg-black selection:text-white">
      <Navbar />

      {/* ===== HERO CAROUSEL SECTION ===== */}
      <section className="relative pt-6 pb-10 px-4 md:px-8 flex justify-center">
        
        {/* Container Banner dengan Border Tebal */}
        <div className="relative w-full max-w-[1400px] h-[400px] md:h-[650px] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden group">
          
          {/* Image */}
          <img
            src={images[index]}
            className="w-full h-full object-cover transition-transform duration-1000 ease-in-out transform group-hover:scale-105"
            alt="Banner Romantic Marder"
          />

          {/* Overlay Gelap (Supaya teks terbaca) */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500"></div>

          {/* Text Content di atas Banner (Tambahan Baru) */}
          <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full text-white">
            <p className="text-sm md:text-base font-bold tracking-[0.4em] mb-2 uppercase text-gray-200">
              Est. 2021 • Bandung
            </p>
            <h1 className="text-5xl md:text-8xl font-black uppercase leading-none mb-6 drop-shadow-lg">
              Romantic <br/> Marder
            </h1>
            <Link 
              href="/shop" 
              className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 border-2 border-transparent hover:border-white"
            >
              Shop Collection
            </Link>
          </div>

          {/* Indikator Slide (Titik-titik) */}
          <div className="absolute bottom-8 right-8 flex gap-2">
            {images.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 transition-all duration-300 ${i === index ? 'w-8 bg-white' : 'w-4 bg-white/50'}`} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* ===== RUNNING TEXT / MARQUEE (Tambahan Baru) ===== */}
      <div className="bg-black text-white overflow-hidden py-3 border-y-4 border-black">
        <div className="whitespace-nowrap animate-marquee flex gap-8">
           {/* Teks diulang-ulang manual atau pakai CSS animation */}
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ NEW ARRIVALS DROPPED</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ LIMITED EDITION</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ WITHERING ATROPHIES</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ NEW ARRIVALS DROPPED</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ LIMITED EDITION</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ WITHERING ATROPHIES</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ NEW ARRIVALS DROPPED</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ LIMITED EDITION</span>
           <span className="text-lg font-bold tracking-widest uppercase mx-4">★ WITHERING ATROPHIES</span>
        </div>
      </div>

      {/* ===== PRODUCT LIST ===== */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Header Section Produk yang Lebih Keren */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 pb-4 border-b-2 border-black">
          <div>
            <span className="text-sm font-bold text-gray-500 tracking-widest uppercase">Catalog</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mt-1">
              Latest <span className="text-transparent bg-clip-text bg-linear-to-r from-black to-gray-600">Drops</span>
            </h2>
          </div>
          <Link 
            href="/shop" 
            className="hidden md:block text-sm font-bold border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition"
          >
            VIEW ALL PRODUCTS &rarr;
          </Link>
        </div>

        {/* Grid Produk */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 border-2 border-dashed border-gray-300 rounded  flex justify-center">
            <p className="text-gray-500 font-medium">No products available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 h-[350px]">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Tombol View All Mobile (Hanya muncul di HP) */}
        <div className="mt-12 text-center md:hidden">
           <Link href="/shop" className="inline-block w-full py-4 border-2 border-black font-bold uppercase hover:bg-black hover:text-white transition">
             View All Products
           </Link>
        </div>

      </div>
      
      <Footer />
    </main>
  );
}