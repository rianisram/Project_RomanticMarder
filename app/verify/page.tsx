"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function VerifyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tokenString = searchParams.get("token");

  const [message, setMessage] = useState("Sedang memverifikasi...");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!tokenString) {
      setMessage("Token tidak ditemukan");
      setError(true);
      return;
    }

    const verifyEmail = async () => {
      try {
        const res = await fetch(`/api/auth/verify?token=${tokenString}`);
        const data = await res.json();

        if (!res.ok) {
          setMessage(data.message || "Verifikasi gagal");
          setError(true);
          return;
        }

        setMessage("Email berhasil diverifikasi. Redirect ke login...");
        setTimeout(() => {
          router.push("/login");
        }, 2000);

      } catch (err) {
        setMessage("Terjadi kesalahan server");
        setError(true);
      }
    };

    verifyEmail();
  }, [tokenString, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-96 text-center">
        <h1 className="text-xl font-bold mb-3">Verifikasi Email</h1>
        <p className={error ? "text-red-600" : "text-green-600"}>
          {message}
        </p>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          Loading...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}