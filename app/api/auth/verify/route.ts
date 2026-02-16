// api/auth/verify/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.json({ message: "Token tidak valid" }, { status: 400 });
  }

  const verifyToken = await prisma.token.findFirst({
    where: {
      token,
      type: "EMAIL_VERIFY",
      expiresAt: { gt: new Date() },
    },
  });

  if (!verifyToken) {
    return NextResponse.json({ message: "Token expired / tidak valid" }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: verifyToken.userId },
    data: { isVerified: true },
  });

  await prisma.token.delete({
    where: { id: verifyToken.id },
  });

  return NextResponse.json({ message: "Email berhasil diverifikasi" });
}
