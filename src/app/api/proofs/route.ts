import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const proofs = await prisma.proofSubmission.findMany({
    include: { campaign: true },
    orderBy: { timestamp: "desc" }
  });
  return NextResponse.json({ proofs });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const proof = await prisma.proofSubmission.create({
      data: {
        campaignId: body.campaignId,
        onChainProofId: body.onChainProofId,
        djWalletAddress: body.djWalletAddress,
        artistWalletAddress: body.artistWalletAddress,
        trackTitle: body.trackTitle,
        trackHash: body.trackHash,
        proofUri: body.proofUri,
        notes: body.notes,
        suiTransactionDigest: body.suiTransactionDigest
      }
    });
    return NextResponse.json({ proof }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
