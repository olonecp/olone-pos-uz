import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Barcha ma'lumotlarni olish (Tovarlar + Cheklar + Kunlik Z-Hisobot)
export async function GET() {
  try {
    const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    const receipts = await prisma.receipt.findMany({ orderBy: { createdAt: "desc" }, take: 30 });

    const today = new Date().toDateString();
    const todayReceipts = receipts.filter((r) => new Date(r.createdAt).toDateString() === today);

    const zReport = {
      count: todayReceipts.length,
      total: todayReceipts.reduce((s, r) => s + r.totalAmount, 0),
      cash: todayReceipts.filter((r) => r.paymentType === "CASH").reduce((s, r) => s + r.totalAmount, 0),
      card: todayReceipts.filter((r) => r.paymentType === "CARD").reduce((s, r) => s + r.totalAmount, 0),
    };

    return NextResponse.json({ success: true, products, receipts, zReport });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

// Yangi tovar qo'shish yoki Fiskal chek yaratish
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.action === "ADD_PRODUCT") {
      const product = await prisma.product.create({
        data: {
          name: body.name,
          mxikCode: body.mxikCode,
          price: Number(body.price),
          vatRate: Number(body.vatRate || 12),
        },
      });
      return NextResponse.json({ success: true, product });
    }

    if (body.action === "CHECKOUT") {
      const fiscalSign = Math.floor(100000000000 + Math.random() * 900000000000).toString();
      const qrCodeUrl = `https://soliq.uz{Date.now()}&s=${body.total}&fn=UZ2026OLONE&fp=${fiscalSign}`;

      const receipt = await prisma.receipt.create({
        data: {
          totalAmount: Number(body.total),
          paymentType: body.paymentType,
          fiscalSign,
          qrCodeUrl,
          itemsJson: JSON.stringify(body.cart),
          status: "FISCALIZED",
        },
      });
      return NextResponse.json({ success: true, receipt });
    }

    return NextResponse.json({ success: false, error: "Noma'lum amal" }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

