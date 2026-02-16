import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: any;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    // Pastikan link ini sesuai dengan folder detail produkmu (misal: /shop/id atau /products/id)
    <Link href={`products/${product.id}`} className="group block border-2  hover:border-black transition-all duration-300 p-2">
      
      {/* BAGIAN GAMBAR (DIPERBAIKI) */}
      <div className="relative w-full h-[250px] bg-gray-100 overflow-hidden mb-4 rounded-xl">
        {product.images && product.images.length > 0 ? (
          <Image
            src={product.images[0].url}
            alt={product.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition duration-500 ease-in-out mix-blend-multiply"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 text-sm">
            No Image
          </div>
        )}
        
        {/* Badge jika stok habis */}
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            Sold Out
          </div>
        )}

      </div>
      {/* BAGIAN TEXT */}
      <div className="text-left px-1">
        <h3 className="text-sm md:text-base font-bold uppercase tracking-tight mb-1 group-hover:underline decoration-2  line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm md:text-base text-gray-600 font-medium">
          {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(product.price)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;