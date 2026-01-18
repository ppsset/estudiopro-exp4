import { NextResponse } from "next/server";
import { knowledgeTopics } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ items: knowledgeTopics });
}

export async function POST() {
  return NextResponse.json({ status: "created" }, { status: 201 });
}
