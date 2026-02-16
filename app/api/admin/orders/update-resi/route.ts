import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
// Contoh kalau pakai path relative manual:
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 
// Atau sesuaikan jumlah "../" sampai ketemu foldernya.

// 👇 PERHATIKAN: Tidak ada kata 'default'
export async function POST(req: Request) {
  // @ts-ignore
  const session = await getServerSession(authOptions);
  
  // Cek Admin (Pakai as any biar tidak error role)
  if (!session || (session.user as any).role !== "ADMIN") {
    return NextResponse.json({ message: "Akses Ditolak!" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { orderId, resi } = body;

    if (!orderId || !resi) {
      return NextResponse.json({ message: "Data kurang lengkap" }, { status: 400 });
    }

    // Update Resi
    const updatedOrder = await prisma.order.update({
      where: { orderNumber: String(orderId) },
      data: {
        resi: resi,             
        paymentStatus: "SHIPPED", // Pastikan enum SHIPPED sudah ada di schema
      },
    });

    return NextResponse.json({ message: "Sukses", data: updatedOrder });

  } catch (error: any) {
    console.error("Error Update:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}