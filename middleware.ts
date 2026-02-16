import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Ambil role dari token user
    const userRole = req.nextauth.token?.role;
    const pathname = req.nextUrl.pathname;

    // ⛔️ PROTEKSI KHUSUS HALAMAN ADMIN
    // Jika mau masuk "/admin" TAPI role bukan "ADMIN" -> Tendang ke Home
    if (pathname.startsWith("/admin") && userRole !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      // ✅ Syarat utama: User WAJIB Login dulu (token harus ada)
      // Kalau belum login, otomatis dilempar ke halaman Login oleh NextAuth
      authorized: ({ token }) => !!token,
    },
  }
);

// 👇 DAFTAR HALAMAN YANG DIJAGA SATPAM
// Halaman lain (Home, Shop, Product Detail) bebas akses tanpa login
export const config = {
  matcher: [
    "/admin/:path*",   // Semua halaman admin dikunci
    "/checkout",       // Checkout wajib login
    "/orders",         // Riwayat pesanan wajib login
    "/track"           // (Opsional) Lacak pesanan biasanya public, tapi kalau mau dikunci boleh masuk sini
  ],
};