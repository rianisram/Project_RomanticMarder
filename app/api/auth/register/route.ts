import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { name, lastName, email, password, role,} = await req.json();
    // cek email
    const isExist = await prisma.user.findUnique({
      where: { email },
    });

    if (isExist) {
      return NextResponse.json(
        { message: "Email sudah terdaftar" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const isAdmin = role === "ADMIN";

    // create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        lastName,
        password: hashedPassword,
        role: isAdmin ? "ADMIN" : "CUSTOMER",
        isVerified: isAdmin ? true : false, // 🔥 ADMIN auto verified
      },
    });

    //  JIKA ADMIN → SELESAI
    if (isAdmin) {
      return NextResponse.json({
        message: "Admin berhasil dibuat",
      });
    }

    // ======================
    // USER → VERIFIKASI EMAIL
    // ======================

    const tokenString = crypto.randomBytes(32).toString("hex");

    await prisma.token.create({
      data: {
        token: tokenString,
        userId: user.id,
        type: "EMAIL_VERIFY",
        expiresAt: new Date(Date.now() + 1000 * 60 * 60), // 1 jam
      },
    });

    const verifyUrl = `${process.env.NEXT_PUBLIC_URL}/verify?token=${tokenString}`;

    await sendEmail(
      email,
      "Verifikasi Akun Anda",
      `
        <p>Halo <b>${name}</b>,</p>
        <p>Silakan klik link berikut untuk verifikasi akun Anda:</p>
        <a href="${verifyUrl}">${verifyUrl}</a>
        <p>Link berlaku selama 1 jam.</p>
      `
    );

    return NextResponse.json({
      message: "Registrasi berhasil, silakan cek email untuk verifikasi",
    });

  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}
