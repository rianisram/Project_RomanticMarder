"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ProductImage = {
  id: number;
  url: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  images: ProductImage[];
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Yakin ingin menghapus produk ini?");
    if (!confirmDelete) return;

    await fetch(`/api/admin/products/${id}`, {
      method: "DELETE",
    });

    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="p-6 flex flex-col gap-5">
      <div className="flex justify-between items-center mb-4 p-4 bg-gray-300 border-2 ">
        <h1 className="text-2xl font-bold  ">Products</h1>
      </div>
      <div className="flex justify-end w-20px items-center ">
      <Link
        href="/admin/products/create"
        className="bg-gray-500 text-white px-4 py-2 rounded flex justify-end border-2"
        >
        + Add Product
      </Link>
      </div>

      <table className="w-full border-2 border-black p-4">
        <thead> 
          <tr className="bg-[#98989a] text-center border-2 border-black text-white">
            <th className="border-2 p-2 border-black">Name</th>
            <th className="border-2 p-2 border-black">Price</th>
            <th className="border-2 p-2 border-black">Stock</th>
            <th className="border-2 p-2 border-black">Action</th>
            <th className="border-2 p-2 border-black">Image</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="bg-gray-100 text-black text-center border-2">
              <td className="border-2 p-2 border-black">{p.name}</td>
              <td className="border-2 p-2 border-black">Rp {p.price}</td>
              <td className="border-2 p-2 border-black">{p.stock}</td>

              <td className="border p-2 space-x-3">
                <Link
                  href={`/admin/products/edit/${p.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>

              <td className="border-2 p-2">
                {p.images?.length > 0 ? (
                  <img
                    src={p.images[0].url}
                    alt={p.name}
                    className="w-40 h-40 object-cover rounded border-2 flex justify-center items-center"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </td>
            </tr>
          ))}

          {products.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center p-4 text-gray-500">
                Tidak ada produk
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
