import { db } from "@/lib/database";
import { EmailData, emails } from "@/lib/schema";
import { desc, like, or } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest): Promise<Response> {
  const emailData: EmailData = await req.json();
  const threadId = crypto.randomUUID();
  emailData.threadId = emailData.threadId || threadId;

  const email = await db.insert(emails).values(emailData).returning();

  return Response.json(email[0], { status: 200 });
}

export async function GET(req: NextRequest): Promise<Response> {
  const searchParams = req.nextUrl.searchParams;
  const search = searchParams.get("search");

  const emailList = await db
    .select()
    .from(emails)
    .where(
      search !== null
        ? or(
            like(emails.subject, `%${search}%`),
            like(emails.content, `%${search}%`),
            like(emails.from, `%${search}%`),
            like(emails.to, `%${search}%`)
          )
        : undefined
    )
    .orderBy(desc(emails.createdAt));

  return Response.json(emailList, { status: 200 });
}
