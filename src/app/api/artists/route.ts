import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const artists = await prisma.artistProfile.findMany({ include: { user: true, campaigns: true } });
  return NextResponse.json({ artists });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await prisma.user.create({
      data: {
        displayName: body.artistName,
        email: body.email,
        walletAddress: body.walletAddress,
        role: "ARTIST",
        artistProfile: {
          create: {
            artistName: body.artistName,
            walletAddress: body.walletAddress,
            socialLinks: body.socialLinks ?? [],
            uploadedTracks: body.uploadedTracks ?? [],
            campaignHistory: []
          }
        }
      },
      include: { artistProfile: true }
    });
    return NextResponse.json({ artist: user.artistProfile }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
