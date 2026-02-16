import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/jwt";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return NextResponse.json({ message: "Email tidak ditemukan" }, { status: 400 });
  }

  if (user.role !== "ADMIN" && !user.isVerified) {
  return NextResponse.json({ message: "Email belum diverifikasi" }, { status: 400 });
}

const isValid = await bcrypt.compare(password, user.password);

if (!isValid) {
  return NextResponse.json(
    { message: "Password salah" },
    { status: 400 }
  );
}


  const token = signToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  return NextResponse.json({
    message: "Login berhasil",
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}
