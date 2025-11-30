import { db } from "@/lib/database";
import { emails } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function PATCH(
  req: NextRequest,
  context: { params: { id: string } }
) {
  const { id } = context.params;
  const email = await db
    .update(emails)
    .set({ isRead: true })
    .where(eq(emails.id, Number(id)))
    .returning();

  return Response.json(email, { status: 200 });
}
