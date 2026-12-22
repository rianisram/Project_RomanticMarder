import { prisma } from "@/lib/prisma";
import UpdateStatusButton from "./UpdateStatusButton";
import InputResi from "./InputResi";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  // Ambil semua order, urutkan dari yang terbaru
  const orders = await prisma.order.findMany({
    include: {
      items: {
        include: { product: true } // Supaya kita tahu barang apa yang dibeli
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Daftar Pesanan Masuk</h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Item</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="p-4 font-mono text-sm">{order.orderNumber}</td>
                <td className="p-4">
                  <p className="font-bold">{order.customerName || "Guest"}</p>
                  <p className="text-xs text-gray-500">{order.customerPhone}</p>
                  <p className="text-xs text-gray-500 truncate max-w-[150px]">{order.customerAddress}</p>
                </td>
                <td className="p-4 font-bold">Rp {order.total}</td>
                <td className="p-4">
                  <div className="flex flex-col gap-2 items-start">
                    <span className={`px-2 py-1 rounded text-xs font-bold
                      ${order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-700' :
                        order.paymentStatus === 'FAILED' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'}
                    `}>
                      {order.paymentStatus}
                    </span>
                    {/* input resi */}
                    <InputResi
                      orderId={order.orderNumber}
                      status={order.paymentStatus}
                      existingResi={order.resi}
                    />
                    {/* Tombol Cek Manual */}
                    <UpdateStatusButton
                      orderId={order.orderNumber}
                      currentStatus={order.paymentStatus}
                    />
                  </div>
                </td>
                <td className="p-4 text-sm">
                  {order.items.map((item, idx) => (
                    <div key={idx}>
                      {item.product.name} ({item.size}) x{item.quantity}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="p-10 text-center text-gray-500">Belum ada pesanan.</div>
        )}
      </div>
    </div>
  );
}