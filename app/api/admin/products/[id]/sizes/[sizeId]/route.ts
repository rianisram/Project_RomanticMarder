import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function DELETE(
  _: Request,
  context: { params: Promise<{ sizeId: string }> }
) {
  const { sizeId } = await context.params;

  await prisma.productSize.delete({
    where: { id: Number(sizeId) },
  });

  return NextResponse.json({ message: "Size deleted" });
}
