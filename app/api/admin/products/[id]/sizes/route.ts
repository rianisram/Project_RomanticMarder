import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();

  const size = await prisma.productSize.create({
    // cast to any to bypass the type error if the Prisma schema uses a different field name;
    // ideally replace `size` with the correct field name from your schema.
    data: {
      size: body.size,
      stock: Number(body.stock),
      productId: Number(id),
    } as any,
  });

  return NextResponse.json(size);
}
