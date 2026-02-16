"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    router.push("/login");
  };

  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside className="w-64 bg-black text-white p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <h1 className="text-xl font-bold">Admin Panel</h1>

          <nav className="space-y-2">
            <Link href="/admin" className="block hover:underline">
              Dashboard
            </Link>

            <Link href="/admin/products" className="block hover:underline">
              Products
            </Link>

            <Link href="/admin/orders" className="block hover:underline">
              Orders
            </Link>
          </nav>
        </div>

        {/* LOGOUT */}
        
        <button
          onClick={logout}
          className="mt-6 bg-white text-black py-2 text-1xl font-bold rounded"
        >
          Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-8 bg-gray-50">
        {children}
      </main>
    </div>
  );
}
