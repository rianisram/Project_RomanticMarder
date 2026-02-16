import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const totalOrders = await prisma.order.count();
  const pendingOrders = await prisma.order.count({
    where: { paymentStatus: "PENDING" },
  });

  const revenue = await prisma.order.aggregate({
    _sum: { total: true },
    where: { paymentStatus: "PAID" },
  });

  return (
    <div className="space-y-6 ">
      <h1 className="text-2xl font-bold p-4 bg-[#3e3d3d] text-white">Dashboard Admin</h1>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">
        <StatBox title="Total Orders" value={totalOrders} />
        <StatBox title="Pending Orders" value={pendingOrders} />
        <StatBox
          title="Total Revenue"
          value={`Rp ${revenue._sum.total ?? 0}`}
        />
      </div>

      {/* QUICK ACCESS */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <DashboardCard
          title="Manage Products"
          href="/admin/products"
        />
        <DashboardCard
          title="View Orders"
          href="/admin/orders"
        />
      </div>
    </div>
  );
}

function StatBox({
  title,
  value,
}: {
  title: string;
  value: any;
}) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

function DashboardCard({
  title,
  href,
}: {
  title: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block bg-white p-6 rounded shadow hover:bg-gray-100"
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-500">
        Click to manage
      </p>
    </Link>
  );
}
