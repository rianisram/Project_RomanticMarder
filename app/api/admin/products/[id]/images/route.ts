import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    const image = await prisma.productImage.create({
      data: {
        url: body.url,
        productId: Number(id),
      },
    });

    return NextResponse.json(image);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Upload image gagal" },
      { status: 500 }
    );
  }
}