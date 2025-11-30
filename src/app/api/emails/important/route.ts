import { db } from "@/lib/database";
import { EmailDirection, emails } from "@/lib/schema";
import { and, desc, eq } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest): Promise<Response> {
  const emailList = await db
    .select()
    .from(emails)
    .where(
      and(
        eq(emails.direction, EmailDirection.INCOMING),
        eq(emails.isImportant, true)
      )
    )
    .orderBy(desc(emails.createdAt));

  return Response.json(emailList, { status: 200 });
}
