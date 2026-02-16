import prisma from "@/lib/prisma";
import OrderStatusForm from "./OrderStatusForm";

export default async function AdminOrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 🔑 WAJIB await
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      user: true,
      items: {
        include: {
          product: true,
        },
      },
      address: true,
      payment: true,
    },
  });

  if (!order) {
    return <div>Order tidak ditemukan</div>;
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Detail Order</h1>

      <div className="border p-4 rounded">
        <p><b>Order Number:</b> {order.orderNumber}</p>
        <p><b>Status Pembayaran:</b> {order.paymentStatus}</p>
        <p><b>Status Pengiriman:</b> {order.shippingStatus}</p>
        <p><b>Total:</b> Rp {order.total}</p>
      </div>

      <div className="border p-4 rounded">
        <h2 className="font-semibold">Item</h2>

        {order.items.map((item) => (
          <div key={item.id} className="border-b py-2">
            <p>{item.product.name}</p>
            <p>Qty: {item.quantity}</p>
          </div>
        ))}

        {/* 🔥 FORM UPDATE STATUS */}
        <OrderStatusForm order={order} />
      </div>
    </div>
  );
}
