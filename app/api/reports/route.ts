import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ status: "report_requested", format: "pdf" });
}
