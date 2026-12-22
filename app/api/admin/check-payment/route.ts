import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentStatus } from "@prisma/client"; // 👈 1. TAMBAHKAN IMPORT INI
// @ts-ignore
import Midtrans from "midtrans-client";

const snap = new Midtrans.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey:
    process.env.MIDTRANS_CLIENT_KEY ||
    process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
});

export async function POST(req: Request) {
  try {
    const { orderId } = await req.json();

    // 1. Cek Status ke Midtrans
    const statusResponse = await snap.transaction.status(orderId);
    
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;

    console.log(`Order ${orderId} status di Midtrans: ${transactionStatus}`);

    // 2. Tentukan Status (Gunakan Type PaymentStatus agar tidak Error)
    // 👇 PERBAIKAN DI SINI: Kita kasih tipe data "PaymentStatus"
    let newPaymentStatus: PaymentStatus = "PENDING"; 

    if (transactionStatus == 'capture') {
      if (fraudStatus == 'challenge') {
        newPaymentStatus = "PENDING";
      } else if (fraudStatus == 'accept') {
        newPaymentStatus = "PAID";
      }
    } else if (transactionStatus == 'settlement') {
      newPaymentStatus = "PAID";
    } else if (transactionStatus == 'cancel' || transactionStatus == 'deny' || transactionStatus == 'expire') {
      newPaymentStatus = "FAILED";
    } else if (transactionStatus == 'pending') {
      newPaymentStatus = "PENDING";
    }

    // 3. Update Database
    const updatedOrder = await prisma.order.update({
      where: { orderNumber: orderId },
      data: { 
        paymentStatus: newPaymentStatus // Sekarang ini sudah aman (bukan string biasa lagi)
      }
    });

    return NextResponse.json({ 
      message: "Status updated", 
      newStatus: newPaymentStatus 
    });

  } catch (error: any) {
    console.error("Check Status Error:", error);
    return NextResponse.json({ message: "Gagal cek status", error: error.message }, { status: 500 });
  }
}