import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// ============================================================================
// 1. GET: Untuk mengambil data produk (Dipakai saat halaman Edit dibuka)
// ============================================================================
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        images: true,
        category: true,
        sizes: true,
      },
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// ============================================================================
// 2. DELETE: Untuk menghapus produk (Termasuk Force Delete)
// ============================================================================
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);

    if (isNaN(productId)) {
       return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
    }

    // Gunakan Transaction agar semua data anak terhapus bersih
    await prisma.$transaction(async (tx) => {
      // a. Hapus OrderItem (Riwayat pesanan)
      await tx.orderItem.deleteMany({ where: { productId } });
      
      // b. Hapus Images
      await tx.productImage.deleteMany({ where: { productId } });

      // c. Hapus Sizes
      await tx.productSize.deleteMany({ where: { productId } });

      // d. Hapus Produk Utama
      await tx.product.delete({ where: { id: productId } });
    });

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("DELETE Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: String(error) },
      { status: 500 }
    );
  }
}

// ============================================================================
// 3. PATCH: Untuk update/edit data produk
// ============================================================================
// ... (GET dan DELETE biarkan tetap ada di atas) ...

// UPDATE BAGIAN PATCH INI SAJA:
// ... (Bagian GET dan DELETE biarkan sama seperti sebelumnya)

// UPDATE BAGIAN PATCH SAJA:
export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);

    const body = await request.json();
    const { 
      name, slug, sku, price, stock, description, categoryId, 
      colors,    // String (contoh: "Merah, Biru")
      isActive,  // Boolean
      sizes,     // Array ukuran
      images     // Array URL gambar
    } = body;

    const updatedProduct = await prisma.$transaction(async (tx) => {
      // 1. Update data dasar produk (SESUAI SCHEMA KAMU)
      const product = await tx.product.update({
        where: { id: productId },
        data: {
          name,
          slug,         // Update slug
          sku,          // Update SKU
          colors,       // Update warna (string)
          isActive: Boolean(isActive), // Update status aktif
          price: Number(price),
          stock: Number(stock),
          description,
          categoryId: categoryId ? Number(categoryId) : null, // Handle jika null
        },
      });

      // 2. Update Sizes (Hapus lama -> Buat baru)
      if (sizes && sizes.length > 0) {
        await tx.productSize.deleteMany({ where: { productId } });
        await tx.productSize.createMany({
          data: sizes.map((s: any) => ({
            label: s.label,
            stock: Number(s.stock),
            productId: productId,
          })),
        });
      }

      // 3. Update Images (Hapus lama -> Buat baru)
      if (images && images.length > 0) {
        await tx.productImage.deleteMany({ where: { productId } });
        await tx.productImage.createMany({
          data: images.map((url: string) => ({
            url: url,
            productId: productId,
          })),
        });
      }

      return product;
    });

    return NextResponse.json({ message: "Product updated", data: updatedProduct });

  } catch (error) {
    console.error("PATCH Error:", error);
    return NextResponse.json({ message: "Internal Server Error", error: String(error) }, { status: 500 });
  }
}

//     return NextResponse.json({ 
//       message: "Product updated successfully", 
//       data: updatedProduct 
//     });

//   } catch (error) {
//     console.error("PATCH Error:", error);
//     return NextResponse.json(
//       { message: "Internal Server Error", error: String(error) },
//       { status: 500 }
//     );
//   }
// }