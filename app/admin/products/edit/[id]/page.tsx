"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // State Form
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    sku: "",
    price: 0,
    stock: 0,
    colors: "",
    description: "",
    categoryId: "",
    isActive: true,
    images: [] as string[],
  });

  // State Ukuran
  const [sizes, setSizes] = useState([
    { label: "", stock: 0 },
  ]);

  // FETCH DATA SAAT LOAD
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        if (!res.ok) throw new Error("Gagal");
        const data = await res.json();

        setFormData({
          name: data.name,
          slug: data.slug || "",
          sku: data.sku || "",
          price: data.price,
          stock: data.stock,
          colors: data.colors || "",
          description: data.description || "",
          categoryId: data.categoryId || "",
          isActive: data.isActive ?? true,
          images: data.images ? data.images.map((img: any) => img.url) : [],
        });

        // LOAD SIZES DARI DATABASE
        if (data.sizes && data.sizes.length > 0) {
          setSizes(data.sizes.map((s: any) => ({ label: s.label, stock: s.stock })));
        } else {
          // Jika kosong, beri default satu baris
          setSizes([{ label: "S", stock: 0 }]);
        }

      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === "checkbox" 
      ? (e.target as HTMLInputElement).checked 
      : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  // --- LOGIC SIZE ---
  const handleSizeChange = (index: number, field: "label" | "stock", value: string | number) => {
    const newSizes = [...sizes];
    // @ts-ignore
    newSizes[index][field] = value;
    setSizes(newSizes);
  };
  const addSizeRow = () => setSizes([...sizes, { label: "", stock: 0 }]);
  const removeSizeRow = (index: number) => setSizes(sizes.filter((_, i) => i !== index));
  // ------------------

  // Logic Upload Gambar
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
      const totalStockFromSizes = sizes.reduce((acc, curr) => acc + Number(curr.stock), 0);

      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: totalStockFromSizes > 0 ? totalStockFromSizes : Number(formData.stock),
          categoryId: formData.categoryId ? Number(formData.categoryId) : null,
          sizes: sizes, // Update sizes
        }),
      });

      if (res.ok) {
        alert("Produk berhasil diupdate!");
        router.push("/admin/products");
        router.refresh();
      } else {
        alert("Gagal update produk.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow rounded mt-10">
      <h1 className="text-2xl font-bold mb-6">Edit Produk</h1>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        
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
        </div>

        {/* INFO DASAR */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Nama Produk</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
          <div>
            <label className="block mb-1 font-medium">Slug</label>
            <input type="text" name="slug" value={formData.slug} onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
             <label className="block mb-1 font-medium">SKU</label>
             <input type="text" name="sku" value={formData.sku} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block mb-1 font-medium">Warna</label>
            <input type="text" name="colors" value={formData.colors} onChange={handleChange} className="w-full border p-2 rounded" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block mb-1 font-medium">Harga</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full border p-2 rounded" required />
          </div>
          <div>
             <label className="block mb-1 font-medium">Kategori</label>
             <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full border p-2 rounded bg-white">
                <option value="">Pilih Kategori</option>
                <option value="1">T-Shirt (ID: 1)</option>
                <option value="2">Jacket (ID: 2)</option>
                <option value="3">Accessories (ID: 3)</option>
             </select>
          </div>
        </div>

        {/* --- INPUT UKURAN (SIZE) --- */}
        <div className="border p-4 rounded bg-blue-50">
          <label className="block mb-2 font-bold text-blue-800">Manajemen Ukuran (Edit)</label>
          <p className="text-xs text-gray-500 mb-3">Sesuaikan stok per ukuran di bawah ini.</p>
          
          {sizes.map((size, index) => (
            <div key={index} className="flex gap-4 mb-2 items-end">
              <div className="w-1/3">
                <label className="text-xs mb-1 block font-semibold">Label</label>
                <input 
                  type="text" 
                  value={size.label} 
                  onChange={(e) => handleSizeChange(index, "label", e.target.value)}
                  className="w-full border p-2 rounded" 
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

          <button type="button" onClick={addSizeRow} className="mt-2 text-sm text-blue-600 font-bold hover:underline">
            + Tambah Ukuran Lain
          </button>
        </div>

        {/* DESKRIPSI & STATUS */}
        <div>
          <label className="block mb-1 font-medium">Deskripsi</label>
          <textarea name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="isActive" id="isActive" checked={formData.isActive} onChange={handleChange} className="w-5 h-5 text-blue-600" />
          <label htmlFor="isActive" className="font-medium">Produk Aktif?</label>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 pt-4 border-t">
            <Link href="/admin/products" className="px-4 py-2 bg-gray-200 rounded">Batal</Link>
            <button type="submit" disabled={isSaving} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex-1">
              {isSaving ? "Simpan Perubahan" : "Simpan Perubahan"}
            </button>
        </div>

      </form>
    </div>
  );
}