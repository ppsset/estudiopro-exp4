import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ status: "ingestion_queued", processed: 0 });
}
