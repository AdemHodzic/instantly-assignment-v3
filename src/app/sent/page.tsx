import React from "react";
import ClientPage from "@/app/client-page";

export default async function Sent() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const url = new URL(`${baseUrl}/api/emails/sent`);
  const response = await fetch(url);
  const emailList = await response.json();
  return <ClientPage emails={emailList} />;
}
