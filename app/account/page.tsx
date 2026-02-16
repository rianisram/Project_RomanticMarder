import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Akun Saya</h1>

      <div className="space-y-3">
        <Link href="/login" className="block bg-black text-white p-2 text-center">
          Login
        </Link>

        <Link href="/register" className="block border p-2 text-center">
          Register
        </Link>
      </div>
    </div>
  );
}
