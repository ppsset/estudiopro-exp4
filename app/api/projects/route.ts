import { NextResponse } from "next/server";
import { projects } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ items: projects });
}

export async function POST() {
  return NextResponse.json({ status: "created" }, { status: 201 });
}
