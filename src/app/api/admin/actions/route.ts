import { NextResponse } from "next/server";
import { apiError, getErrorMessage } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const actions = await prisma.adminAction.findMany({
    include: { admin: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ actions });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const action = await prisma.adminAction.create({
      data: {
        adminUserId: body.adminUserId,
        targetType: body.targetType,
        targetId: body.targetId,
        action: body.action,
        notes: body.notes,
        suiTransactionDigest: body.suiTransactionDigest
      }
    });
    return NextResponse.json({ action }, { status: 201 });
  } catch (error) {
    return apiError(getErrorMessage(error), 400);
  }
}
