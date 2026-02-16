"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateProductPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // State Form Utama
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    sku: "",
    price: 0,
    stock: 0, // Ini stok global/total
    colors: "",
    description: "",
    categoryId: "",
    isActive: true,
    images: [] as string[],
  });

  // State Khusus Ukuran (Array Dinamis)
  const [sizes, setSizes] = useState([
    { label: "S", stock: 0 }, // Default 1 baris
  ]);

  // Handle Input Biasa
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === "checkbox" 
      ? (e.target as HTMLInputElement).checked 
      : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  // --- LOGIC SIZE START ---
  const handleSizeChange = (index: number, field: "label" | "stock", value: string | number) => {
    const newSizes = [...sizes];
    // @ts-ignore
    newSizes[index][field] = value;
    setSizes(newSizes);
  };

  const addSizeRow = () => {
    setSizes([...sizes, { label: "", stock: 0 }]);
  };

  const removeSizeRow = (index: number) => {
    setSizes(sizes.filter((_, i) => i !== index));
  };
  // --- LOGIC SIZE END ---

  // Logic Upload Gambar (Sama seperti sebelumnya)
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsUploading(true);
    const file = e.target.files[0];
    const uploadData = new FormData();
    uploadData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: uploadData });
      if (!res.ok) throw new Error("Gagal upload");
      const data = await res.json();
      setFormData((prev) => ({ ...prev, images: [...prev.images, data.url] }));
    } catch (error) {
      alert("Gagal upload gambar");
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Hitung total stok otomatis dari jumlah stok semua ukuran
      const totalStockFromSizes = sizes.reduce((acc, curr) => acc + Number(curr.stock), 0);

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: totalStockFromSizes > 0 ? totalStockFromSizes : Number(formData.stock), // Prioritas stok ukuran
          categoryId: Number(formData.categoryId),
          sizes: sizes, // Kirim data ukuran ke API
        }),
      });

      if (res.ok) {
        alert("Produk & Ukuran berhasil dibuat!");
        router.push("/admin/products");
        router.refresh();
      } else {
        const err = await res.json();
        alert(`Gagal: ${err.message}`);
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow rounded mt-10">
      <h1 className="text-2xl font-bold mb-6">Tambah Produk Baru</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* GAMBAR */}
        <div className="border p-4 rounded bg-gray-50">
           <label className="block mb-2 font-bold">Gambar Produk</label>
           <div className="flex gap-4 mb-4 flex-wrap">
            {formData.images.map((url, idx) => (
              <div key={idx} className="relative w-24 h-24 border bg-white">
                <img src={url} alt="Product" className="w-full h-full object-cover"/>
                <button type="button" onClick={() => removeImage(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-sm">X</button>
              </div>
            ))}
          </div>
          <input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
          {isUploading && <p className="text-sm text-blue-500 mt-1">Mengupload...</p>}
        </div>

        {/* INFO DASAR */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Nama Produk</label>
            <input type="text" name="name" onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
          <div>
            <label className="block mb-1 font-medium">Slug (URL Unik)</label>
            <input type="text" name="slug" onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
             <label className="block mb-1 font-medium">SKU</label>
             <input type="text" name="sku" onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block mb-1 font-medium">Warna</label>
            <input type="text" name="colors" onChange={handleChange} className="w-full border p-2 rounded" placeholder="Hitam, Putih" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Harga</label>
            <input type="number" name="price" onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
          <div>
             <label className="block mb-1 font-medium">Kategori</label>
             <select name="categoryId" onChange={handleChange} className="w-full border p-2 rounded bg-white" required>
                <option value="">Pilih Kategori</option>
                <option value="1">T-Shirt (ID: 1)</option>
                <option value="2">Jacket (ID: 2)</option>
                <option value="3">Accessories (ID: 3)</option>
                <option value="4">Lainnya</option>
             </select>
          </div>
        </div>

        {/* --- INPUT UKURAN (SIZE) --- */}
        <div className="border p-4 rounded bg-blue-50">
          <label className="block mb-2 font-bold text-blue-800">Manajemen Ukuran & Stok</label>
          <p className="text-xs text-gray-500 mb-3">Total stok produk akan otomatis dihitung dari jumlah stok di bawah ini.</p>
          
          {sizes.map((size, index) => (
            <div key={index} className="flex gap-4 mb-2 items-end">
              <div className="w-1/3">
                <label className="text-xs mb-1 block font-semibold">Label (S/M/L)</label>
                <input 
                  type="text" 
                  value={size.label} 
                  onChange={(e) => handleSizeChange(index, "label", e.target.value)}
                  className="w-full border p-2 rounded" 
                  placeholder="Contoh: XL"
                />
              </div>
              <div className="w-1/3">
                <label className="text-xs mb-1 block font-semibold">Stok</label>
                <input 
                  type="number" 
                  value={size.stock} 
                  onChange={(e) => handleSizeChange(index, "stock", Number(e.target.value))}
                  className="w-full border p-2 rounded" 
                />
              </div>
              <button 
                type="button" 
                onClick={() => removeSizeRow(index)} 
                className="bg-red-100 text-red-600 p-2 rounded hover:bg-red-200 h-[42px]"
              >
                Hapus
              </button>
            </div>
          ))}

          <button 
            type="button" 
            onClick={addSizeRow} 
            className="mt-2 text-sm text-blue-600 font-bold hover:underline"
          >
            + Tambah Ukuran Lain
          </button>
        </div>

        {/* DESKRIPSI & STATUS */}
        <div>
          <label className="block mb-1 font-medium">Deskripsi</label>
          <textarea name="description" rows={4} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="isActive" id="isActive" checked={formData.isActive} onChange={handleChange} className="w-5 h-5 text-blue-600"/>
          <label htmlFor="isActive" className="font-medium">Produk Aktif</label>
        </div>

        {/* TOMBOL */}
        <div className="flex gap-3 pt-4 border-t">
            <Link href="/admin/products" className="px-4 py-2 bg-gray-200 rounded">Batal</Link>
            <button type="submit" disabled={isSaving} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex-1">
              {isSaving ? "Menyimpan..." : "Simpan Produk"}
            </button>
        </div>

      </form>
    </div>
  );
}