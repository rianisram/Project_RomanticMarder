import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ClientActions from "./ClientActions";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footers";

export const dynamic = "force-dynamic";

async function getProduct(id: string) {
  const productId = Number(id);
  if (Number.isNaN(productId)) return null;

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: {
      images: true,
      category: true,
      sizes: true,
    },
  });

  return product;
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);
  if (!product) return notFound();

  // Helper untuk menangani field color/colors
  const displayColor = product.colors || product.colors;

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-8 mt-20 py-8 px-8">
        <div className="flex flex-col md:flex-row gap-12">

          {/* KIRI - GAMBAR */}
          <div className="w-full md:w-1/2 relative aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
            {product.images?.[0] ? (
              <img
                src={product.images[0].url}
                className="w-full h-full object-contain p-8 mix-blend-multiply"
                alt={product.name}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}
          </div>

          {/* KANAN - DETAIL */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h1 className="text-2xl font-black  tracking-tight mb-2">{product.name}</h1>
            <p className="text-gray-700 text-sm mb-6 leading-relaxed">{product.description}</p>

            <div className="border-t border-b border-gray-200 py-4 mb-6">
              <p className="text-xl font-bold text-gray-900">
                {Number(product.price).toLocaleString("id-ID", { style: "currency", currency: "IDR" })}
              </p>
            </div>

            {/* --- BAGIAN WARNA (TEXT SAJA) --- */}
            {displayColor && (
              <p className="mb-2 text-sm text-gray-600 font-medium">
                Warna: <span className="text-black font-bold uppercase">{displayColor}</span>
              </p>
            )}

            {/* --- BAGIAN STATUS --- */}
            <p className="mb-2 text-sm text-gray-600 font-medium">
              Status: {product.stock > 0 ? (
                <span className="text-red-600">Tersedia ({product.stock})</span>
              ) : (
                <span className="text-red-600">Habis</span>
              )}
            </p>

            {/* --- TOMBOL ADD TO CART --- */}
            <div className="mt-4">
              <ClientActions product={product} />
            </div>

            {/* INFO TAMBAHAN */}
            <div className="mt-8 bg-gray-50 p-4 rounded-lg text-sm text-gray-500 space-y-3">
              <p className="flex items-center gap-3">
                <span className="text-xl">🚚</span> Pengiriman 1–3 hari kerja
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">🔄</span> Garansi retur 7 hari
              </p>
              <p className="flex items-center gap-3">
                <span className="text-xl">🛡️</span> Pembayaran aman via Midtrans
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}