import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      slug,
      sku,
      price,
      stock,
      colors,
      description,
      categoryId,
      isActive,
      sizes,  // Array of objects: [{ label: 'S', stock: 10 }]
      images, // Array of strings: ["url1", "url2"]
    } = body;

    // Validasi sederhana
    if (!name || !slug || !price || !categoryId) {
      return NextResponse.json(
        { message: "Mohon lengkapi field wajib (Nama, Slug, Harga, Kategori)" },
        { status: 400 }
      );
    }

    // Gunakan Transaction untuk create Product + Images + Sizes sekaligus
    const newProduct = await prisma.$transaction(async (tx) => {
      
      // 1. Buat Product Utama
      const product = await tx.product.create({
        data: {
          name,
          slug,
          sku,
          colors,
          description,
          isActive: isActive ?? true, // Default true
          price: Number(price),
          stock: Number(stock),
          categoryId: Number(categoryId),
        },
      });

      // 2. Buat Sizes (Jika ada)
      if (sizes && sizes.length > 0) {
        await tx.productSize.createMany({
          data: sizes.map((s: any) => ({
            label: s.label,
            stock: Number(s.stock),
            productId: product.id,
          })),
        });
      }

      // 3. Buat Images (Jika ada)
      if (images && images.length > 0) {
        await tx.productImage.createMany({
          data: images.map((url: string) => ({
            url: url,
            productId: product.id,
          })),
        });
      }

      return product;
    });

    return NextResponse.json(
      { message: "Product created successfully", data: newProduct },
      { status: 201 }
    );

  } catch (error) {
    console.error("CREATE Product Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: String(error) },
      { status: 500 }
    );
  }
}

// Tambahkan GET juga disini untuk mengambil list semua produk (dipakai di halaman tabel admin)
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true, // Sertakan data kategori
        images: true,   // Sertakan gambar buat thumbnail
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: "Error fetching products" }, { status: 500 });
  }
}