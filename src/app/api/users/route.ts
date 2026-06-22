import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await prisma.user.create({
      data: {
        email: body.email,
        displayName: body.displayName,
        walletAddress: body.walletAddress,
        role: body.role
      }
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
