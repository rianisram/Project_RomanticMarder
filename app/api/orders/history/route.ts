import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route"; // Pastikan path ini benar

export async function GET(req: Request) {
  // 1. Cek User Login
  // @ts-ignore
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    // 2. Ambil Pesanan Milik User Ini
    const orders = await prisma.order.findMany({
      where: {
        // @ts-ignore
        userId: Number(session.user.id), // Filter berdasarkan ID User yang login
      },
      include: {
        items: {
          include: { product: true },
        },
      },
      orderBy: {
        createdAt: "desc", // Urutkan dari yang terbaru
      },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Error ambil history:", error);
    return NextResponse.json({ message: "Error server" }, { status: 500 });
  }
}