import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const reputation = await prisma.reputationRecord.findMany({
    include: { dj: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ reputation });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reputation = await prisma.reputationRecord.create({
      data: {
        djId: body.djId,
        completedCampaigns: Number(body.completedCampaigns ?? 0),
        disputedCampaigns: Number(body.disputedCampaigns ?? 0),
        artistRating: body.artistRating,
        verificationStatus: body.verificationStatus ?? "placeholder",
        reputationScore: Number(body.reputationScore ?? 0),
        notes: body.notes
      }
    });
    return NextResponse.json({ reputation }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
