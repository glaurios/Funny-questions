import { NextResponse } from "next/server";
import { getPublicQuestions } from "@/lib/public-questions";

export async function GET() {
  return NextResponse.json({ questions: getPublicQuestions() });
}
