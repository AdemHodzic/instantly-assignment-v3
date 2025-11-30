import { db } from "@/lib/database";
import { EmailDirection, emails } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest): Promise<Response> {
  const emailList = await db
    .select()
    .from(emails)
    .where(eq(emails.direction, EmailDirection.OUTGOING))
    .orderBy(desc(emails.createdAt));

  return Response.json(emailList, { status: 200 });
}
