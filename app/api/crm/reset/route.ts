import { NextResponse } from "next/server";
import { requireCrmPermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

// Deletes every CRM record and leaves the workspace empty. Users and sessions are kept.
export async function POST() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Database is not configured" }, { status: 503 });
  }

  const auth = await requireCrmPermission("delete");
  if (auth.response) return auth.response;

  await prisma.$transaction([
    prisma.activity.deleteMany(),
    prisma.opportunity.deleteMany(),
    prisma.contact.deleteMany(),
    prisma.lead.deleteMany(),
    prisma.account.deleteMany()
  ]);

  return NextResponse.json({ ok: true });
}
