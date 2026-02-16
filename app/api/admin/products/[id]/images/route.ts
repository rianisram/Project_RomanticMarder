import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const image = await prisma.productImage.create({
      data: {
        url: body.url,
        productId: Number(params.id),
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
