import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const campaigns = await prisma.campaign.findMany({
    include: { artist: true, dj: true, proofs: true, transactions: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ campaigns });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const campaign = await prisma.campaign.create({
      data: {
        artistId: body.artistId,
        djId: body.djId,
        artistWalletAddress: body.artistWalletAddress,
        djWalletAddress: body.djWalletAddress,
        trackTitle: body.trackTitle,
        trackHash: body.trackHash,
        genre: body.genre,
        targetLocation: body.targetLocation,
        budgetAmountUsdCents: Number(body.budgetAmountUsdCents),
        vibeAmount: String(body.vibeAmount),
        proofRequirements: body.proofRequirements ?? [],
        expirationDate: new Date(body.expirationDate)
      }
    });
    return NextResponse.json({ campaign }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
