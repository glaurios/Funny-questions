import { NextResponse } from "next/server";
import { calculateFromAnswers, ScoringError } from "@/lib/scoring";
import type { AnswerSubmission } from "@/lib/quiz-types";

export async function POST(request: Request) {
  let payload: { answers?: AnswerSubmission[] };

  try {
    payload = (await request.json()) as { answers?: AnswerSubmission[] };
  } catch {
    return NextResponse.json(
      { error: "That request was not valid JSON." },
      { status: 400 },
    );
  }

  try {
    const result = calculateFromAnswers(payload.answers ?? []);
    return NextResponse.json({
      score: result.score,
      title: result.title,
      message: result.message,
      supportingLine: result.supportingLine,
      triggerReveal: result.triggerReveal,
    });
  } catch (error) {
    const message =
      error instanceof ScoringError
        ? error.message
        : "The meter jammed. Try submitting again.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
