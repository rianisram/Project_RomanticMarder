import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";// Import dari file langkah 1 tadi

export async function GET(req: Request) {
  // 1. Cek User Login
  // @ts-ignore
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // 2. Ambil Pesanan Milik User Ini
  const orders = await prisma.order.findMany({
    where: {
      userId: Number((session.user as any).id), // Filter berdasarkan ID User yang login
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
}