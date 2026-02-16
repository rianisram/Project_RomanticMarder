import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../component/Navbar";
import Footer from "../component/Footers";
// --- FUNGSI GET DATA ---
async function getProducts() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
        include: { images: true },
    });
    return products;
}

export const dynamic = 'force-dynamic';

export default async function ShopPage() {
    const products = await getProducts();

    return (
        <>
        <main className="min-h-screen bg-white selection:bg-black selection:text-white">
            <Navbar />

            {/* --- HEADER --- */}
            <section className="relative bg-black text-white py-24 px-6 text-center overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1618375675366-2076603b2911?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-10 grayscale"></div>
                <div className="relative z-10 max-w-3xl mx-auto">
                    <p className="text-sm tracking-[0.3em] text-gray-400 mb-4 uppercase font-bold">Official Store</p>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
                        All <span className="stroke-text text-transparent">Releases</span>
                    </h1>
                    <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed font-light">
                        Eksplorasi koleksi lengkap Romantic Marder. Temukan potongan favoritmu sebelum kehabisan.
                    </p>
                </div>
            </section>

            {/* --- GRID PRODUK --- */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
                <div className="flex justify-between items-center mb-8 pb-4 border-b-2 border-gray-900">
                    <p className="text-gray-800 font-medium text-lg uppercase tracking-wider">
                        Showing {products.length} Products
                    </p>
                </div>

                {/* Grid Responsif (Desktop 4 Kolom) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {products.map((product) => (
                        <Link href={`products/${product.id}`} key={product.id} className="group block">
                            <div className="relative h-[350px] bg-gray-50 overflow-hidden rounded-sm mb-4 border-2 border-gray-700 flex-col flex gap-1">
                                {product.images && product.images.length > 0 ? (
                                    <Image
                                    src={product.images[0].url}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-4 group-hover:scale-105 transition duration-700 ease-in-out mix-blend-multiply"
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200">No Image</div>
                                )}

                                {/* Badge Sold Out */}
                                {product.stock === 0 && (
                                    <div className="absolute top-2 right-2 bg-black text-white text-xs font-bold px-2 py-1 uppercase tracking-widest z-10">
                                        Sold Out
                                    </div>
                                )}
                                <div className="text-left justify-end mt-auto p-2 ">
                                    <h3 className="text-base md:text-lg font-semibold uppercase tracking-tight leading-tight mb-1 group-hover:underline decoration-2 underline-offset-4">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-600 font-bold">
                                        {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(product.price)}
                                    </p>
                                </div>
                            </div>

                            {/* Info Produk */}
                        </Link>
                    ))}
                </div>

                {/* Empty State */}
                {products.length === 0 && (
                    <div className="text-center py-32 text-gray-400">
                        <h2 className="text-2xl font-bold uppercase mb-2">Belum ada produk</h2>
                        <p>Nantikan koleksi terbaru kami segera.</p>
                    </div>
                )}
            </section>

            <style>{`
                .stroke-text { -webkit-text-stroke: 2px white; }
                `}</style>
        </main>
        <Footer />
     </>
    );
}