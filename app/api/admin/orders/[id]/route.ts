import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // ✅ WAJIB await params
    const { id } = await context.params;
    const orderId = Number(id);

    if (isNaN(orderId)) {
      return NextResponse.json(
        { message: "ID order tidak valid" },
        { status: 400 }
      );
    }

    // 🔐 proteksi admin
    const cookieStore = await cookies();
    const role = cookieStore.get("role")?.value;

    if (role !== "ADMIN") {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      paymentStatus,
      shippingStatus,
      trackingNumber,
    } = body;

    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus,
        shippingStatus,
        trackingNumber,
      },
    });

    return NextResponse.json({
      message: "Order berhasil diupdate",
      order,
    });
  } catch (error) {
    console.error("UPDATE ORDER ERROR:", error);
    return NextResponse.json(
      { message: "Gagal update order" },
      { status: 500 }
    );
  }
}
