
"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  return (

    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/assets/popos2b.png')",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center text-white px-6 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Selamat Datang di Romantic Marder
        </h1>

        {user ? (
          <p className="text-lg mb-6">
            Halo, <b>{user.name}</b> 👋 <br />
            Role: {user.role}
          </p>
        ) : (
          <p className="text-lg mb-6">
            Fashion pria modern. Login untuk mulai berbelanja.
          </p>
        )}

        <a
          href="/login"
          className="inline-block bg-gray-600 hover:bg-gray-800 transition px-6 py-3 rounded text-white font-semibold"
        >
          Login
        </a>
      </div>
    </div>
  );
}
