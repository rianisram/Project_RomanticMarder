import { prisma } from "@/lib/prisma";

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
  });

  if (!product) {
    return <div className="p-8">Produk tidak ditemukan</div>;
  }

  if (product.stock <= 0) {
    return (
      <div className="p-8 text-red-600">
        Maaf, stok produk ini sudah habis.
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <div className="border p-4 rounded">
        <p><b>Produk:</b> {product.name}</p>
        <p><b>Harga:</b> Rp {product.price}</p>
        <p><b>Stok tersedia:</b> {product.stock}</p>
      </div>

      <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded">
        Bayar Sekarang
      </button>
    </div>
  );
}
