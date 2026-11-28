import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { cart, total, paymentType } = body;

    const mockFiscalSign = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    const mockQrUrl = `https://soliq.uz{Date.now()}&s=${total}&fn=UZ99001122&i=105&fp=${mockFiscalSign}`;

    const receipt = await prisma.receipt.create({
      data: {
        totalAmount: total,
        paymentType,
        fiscalSign: mockFiscalSign,
        qrCodeUrl: mockQrUrl,
        itemsJson: JSON.stringify(cart),
        status: "FISCALIZED",
      },
    });

    return NextResponse.json({ success: true, receipt });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Baza bilan xatolik" }, { status: 500 });
  }
}

export async function GET() {
  const receipts = await prisma.receipt.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  return NextResponse.json(receipts);
}

