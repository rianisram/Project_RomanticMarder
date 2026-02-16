"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react"; // 👈 Tambah getSession

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Email atau Password salah");
        setLoading(false);
        return;
      }

      // AMBIL SESSION BARU
      const session: any = await getSession();

      // 👇 DEBUGGING: TAMPILKAN ROLE DI ALERT
      console.log("DATA USER LENGKAP:", session?.user);
      console.log("ROLE YANG DIBACA:", session?.user?.role);
      console.log("APAKAH ADMIN?", session?.user?.role === "ADMIN");

      // LOGIKA REDIRECT
      if (session?.user?.role === "ADMIN") {
        console.log("👉 OTW Admin Panel...");
        window.location.href = "/admin/orders";
      } else {
        console.log("👉 OTW Homepage...");
      
        
        window.location.href = "/homepage"; 
      }
      // router.refresh();

    } catch (err) {
      console.error(err); // Cek console kalau error
      setError("Terjadi kesalahan sistem");
      setLoading(false);
    }
  };

  // ... (Sisa kode UI tampilan login jangan diubah, biarkan sama seperti sebelumnya) ...
  return (
    // ... Paste UI Login kamu yang tadi di sini ...
    // (Saya skip UI-nya agar kode tidak kepanjangan, pakai UI terakhir kamu)
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5] py-8 px-8" style={{
      backgroundImage: "url('assets/bg3.png')", backgroundSize: 'cover', backgroundPosition: 'center'
    }}>
      <form onSubmit={handleLogin} className="py-6 px-6 border-2 rounded-lg w-500px bg-[#f5f5f5]">
        <h2 className="text-4xl font-extrabold mb-4 text-center px-2 py-2">Login</h2>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <input type="email" placeholder="Email" className="w-full mb-5 p-2 border rounded focus:outline-none focus:ring-0" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full mb-4 p-2 border rounded focus:outline-none focus:ring-0" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button disabled={loading} className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-900 font-bold transition">
          {loading ? "Loading..." : "Login"}
        </button>
        <p className="text-sm text-center mt-4">Belum punya akun? <Link href="/register" className="text-blue-600 hover:underline font-bold">Register</Link></p>
      </form>
    </div>
  );
}