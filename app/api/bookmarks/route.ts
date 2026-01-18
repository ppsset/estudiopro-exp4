import { NextResponse } from "next/server";

const mockBookmarks = [
  { id: "bookmark-1", newsItemId: "nfpa-arc-flash", savedAt: new Date().toISOString() },
];

export async function GET() {
  return NextResponse.json({ items: mockBookmarks });
}

export async function POST() {
  return NextResponse.json({ status: "saved" }, { status: 201 });
}
