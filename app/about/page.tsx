import Image from "next/image";
import Link from "next/link";
import Navbar from "../component/Navbar";
import Footer from "../component/Footers";

export default function AboutPage() {
  return (
    <div className="bg-white text-black font-sans selection:bg-black selection:text-white">
      <Navbar />
      {/* --- HERO SECTION --- */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image (Ganti dengan foto model/baju terbaikmu) */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/assets/popos2b.png"
            alt="Romantic Marder Style"
            fill
            className="object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-sm md:text-base tracking-[0.3em] text-gray-200 mb-4 uppercase">
            Est. 2024 • Bandung
          </p>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            Romantic <br /><span className="text-transparent stroke-text hover:text-white transition-colors duration-500">Marder</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
            Bukan sekadar pakaian. Ini adalah pernyataan sikap, romansa jalanan, dan kualitas yang tak terbantahkan.
          </p>
        </div>
      </section>

      {/* --- PHILOSOPHY SECTION --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">
              The Story <br /> Behind The Stitch
            </h2>
            <div className="w-20 h-1 bg-black"></div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Romantic_Marder lahir dari kegelisahan akan *fast fashion* yang membosankan. Kami percaya bahwa setiap benang harus memiliki cerita. 
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Berbasis di Bandung, kami menggabungkan *craftsmanship* lokal dengan desain kontemporer. Fokus kami sederhana: **Material Premium**, **Potongan yang Pas**, dan **Desain yang Berbicara**.
            </p>
            
            {/* Signature / Quote */}
            <div className="pt-4 border-l-4 border-black pl-6 italic text-gray-500">
              "Fashion is the armor to survive the reality of everyday life."
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-24">
            <div className="relative h-80 w-80 translate-y-8">
              <Image 
                src="/assets/lucide new.png"
                alt="Detail Fabric"
                fill
                className="object-cover rounded-sm grayscale hover:grayscale-0 transition duration-500 "
              />
            </div>
            <div className="relative h-80 w-80 -translate-y-8">
               <Image 
                src="/assets/image.png"
                alt="Fashion Shoot"
                fill
                className="object-cover rounded-sm grayscale hover:grayscale-0 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY US (Values) --- */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
            
            <div className="group cursor-pointer">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 group-hover:text-gray-400 transition">
                <span className="text-4xl">01.</span> Quality
              </h3>
              <p className="text-gray-400 leading-relaxed border-t border-gray-800 pt-4">
                Menggunakan bahan Cotton Combed Premium dan sablon terbaik yang tahan lama. Nyaman dipakai seharian.
              </p>
            </div>

            <div className="group cursor-pointer">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 group-hover:text-gray-400 transition">
                <span className="text-4xl">02.</span> Limited
              </h3>
              <p className="text-gray-400 leading-relaxed border-t border-gray-800 pt-4">
                Setiap desain diproduksi dalam jumlah terbatas (*Limited Edition*). Eksklusif untuk kamu yang spesial.
              </p>
            </div>

            <div className="group cursor-pointer">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 group-hover:text-gray-400 transition">
                <span className="text-4xl">03.</span> Local
              </h3>
              <p className="text-gray-400 leading-relaxed border-t border-gray-800 pt-4">
                100% Buatan Indonesia. Mendukung industri kreatif dan pengrajin lokal Bandung.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 px-6 text-center bg-gray-50">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 uppercase text-black">
          Siap Tampil Beda?
        </h2>
        <Link 
          href="/shop" 
          className="inline-block bg-black text-white px-10 py-4 text-lg font-bold tracking-widest hover:bg-white hover:text-black border-2 border-black transition-all duration-300"
        >
          LIHAT KOLEKSI
        </Link>
      </section>

      {/* Tambahkan CSS Stroke Text di global.css atau style tag jika perlu */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px white;
          color: transparent;
        }
      `}</style>
    <Footer />
    </div>
  );
}