import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const transactions = await prisma.transactionRecord.findMany({
    include: { campaign: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ transactions });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const transaction = await prisma.transactionRecord.create({
      data: {
        campaignId: body.campaignId,
        type: body.type,
        amountVibe: body.amountVibe,
        platformFeeVibe: body.platformFeeVibe,
        fromWalletAddress: body.fromWalletAddress,
        toWalletAddress: body.toWalletAddress,
        suiTransactionDigest: body.suiTransactionDigest,
        status: body.status ?? "simulated"
      }
    });
    return NextResponse.json({ transaction }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
