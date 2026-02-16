import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
// @ts-ignore
import Midtrans from "midtrans-client";

const snap = new Midtrans.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY,
});

export async function POST(req: Request) {
  try {
    // 👇 TERIMA DATA KURIR & ONGKIR DARI FRONTEND
    const { items, customerInfo, courier, shippingCost } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "Keranjang kosong" }, { status: 400 });
    }

    // 1. Cari User ID (Sama seperti sebelumnya)
    let userId = null;
    if (customerInfo.email) {
      const user = await prisma.user.findUnique({ where: { email: customerInfo.email } });
      if (user) userId = user.id;
    }

    // 2. Hitung Subtotal Barang
    let subtotal = 0;
    const midtransItems = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: Number(item.productId) },
      });
      if (!product) continue;

      const price = Number(product.price);
      const quantity = Number(item.quantity);
      subtotal += price * quantity;

      midtransItems.push({
        id: item.productId.toString(),
        price: price,
        quantity: quantity,
        name: product.name.substring(0, 45), 
      });
    }

    // 3. HITUNG TOTAL AKHIR (Subtotal + Ongkir dari Frontend)
    const finalShippingCost = Number(shippingCost) || 0;
    const total = subtotal + finalShippingCost;
    
    // Masukkan Ongkir ke Item Midtrans agar muncul di struk
    if (finalShippingCost > 0) {
      midtransItems.push({
        id: "SHIP-FEE",
        price: finalShippingCost,
        quantity: 1,
        name: `Ongkir: ${courier}`,
      });
    }

    const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // 4. SIMPAN KE DATABASE (Update field courier & shippingCost)
    const newOrder = await prisma.order.create({
      data: {
        orderNumber: orderId,
        userId: userId,
        subtotal,
        shippingCost: finalShippingCost, // Simpan ongkir
        courier: courier || "Kurir Toko", // Simpan nama kurir
        total,
        paymentMethod: "MIDTRANS",
        paymentStatus: "PENDING",
        customerName: customerInfo.name,
        customerPhone: customerInfo.phone,
        customerAddress: customerInfo.address,
        items: {
          create: items.map((item: any) => ({
            productId: Number(item.productId),
            price: Number(item.price),
            quantity: Number(item.quantity),
            size: item.size || "-",
          })),
        },
      },
    });

    // 5. Request ke Midtrans
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: total,
      },
      customer_details: {
        first_name: customerInfo.name,
        email: customerInfo.email,
        phone: customerInfo.phone,
      },
      item_details: midtransItems,
    };

    const transaction = await snap.createTransaction(parameter);

    return NextResponse.json({
      message: "Success",
      snapToken: transaction.token,
    });

  } catch (error: any) {
    console.error("Checkout Error:", error);
    return NextResponse.json({ message: "Checkout gagal", error: error.message }, { status: 500 });
  }
}