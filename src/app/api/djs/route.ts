import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const djs = await prisma.dJProfile.findMany({ include: { user: true, campaigns: true, reputationRecords: true } });
  return NextResponse.json({ djs });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await prisma.user.create({
      data: {
        displayName: body.djName,
        email: body.email,
        walletAddress: body.walletAddress,
        role: "DJ",
        djProfile: {
          create: {
            djName: body.djName,
            walletAddress: body.walletAddress,
            location: body.location,
            genres: body.genres ?? [],
            pricePerCampaign: Number(body.pricePerCampaign ?? 0),
            verificationStatus: "pending",
            rating: 0,
            completedCampaigns: 0,
            reputationScore: 0
          }
        }
      },
      include: { djProfile: true }
    });
    return NextResponse.json({ dj: user.djProfile }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
