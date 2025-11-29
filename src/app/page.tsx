import React from "react";
import ClientPage from "@/app/client-page";

export default async function Home({
  searchParams,
}: {
  searchParams: {
    search?: string;
  };
}) {
  const { search } = await searchParams;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const url = new URL(`${baseUrl}/api/emails`);
  if (search) {
    url.searchParams.set("search", search);
  }
  const response = await fetch(url);
  const emailList = await response.json();

  return <ClientPage emails={emailList} />;
}
