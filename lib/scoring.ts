import "server-only";
import { QUESTIONS } from "@/lib/questions";
import { getResultForScore } from "@/lib/results";
import {
  INITIAL_SCORE,
  MAX_SCORE,
  MIN_SCORE,
} from "@/lib/scoring-config";
import type { AnswerSubmission, QuizResult } from "@/lib/quiz-types";

export class ScoringError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScoringError";
  }
}

export function clampScore(score: number): number {
  return Math.min(MAX_SCORE, Math.max(MIN_SCORE, score));
}

export function applyAdjustments(adjustments: number[]): number {
  const total = adjustments.reduce(
    (running, amount) => running + amount,
    INITIAL_SCORE,
  );
  return clampScore(total);
}

function findQuestion(questionId: string) {
  return QUESTIONS.find((question) => question.id === questionId);
}

export function calculateFromAnswers(answers: AnswerSubmission[]): QuizResult {
  if (!Array.isArray(answers) || answers.length === 0) {
    throw new ScoringError("Submit one answer for every required question.");
  }

  const seenQuestions = new Set<string>();
  const adjustments: number[] = [];

  for (const answer of answers) {
    if (!answer?.questionId || !answer?.optionId) {
      throw new ScoringError("Each answer needs a questionId and optionId.");
    }

    if (seenQuestions.has(answer.questionId)) {
      throw new ScoringError("Each question can only be answered once.");
    }
    seenQuestions.add(answer.questionId);

    const question = findQuestion(answer.questionId);
    if (!question) {
      throw new ScoringError("That question is not part of this quiz.");
    }

    const option = question.options.find((item) => item.id === answer.optionId);
    if (!option) {
      throw new ScoringError("That answer does not belong to this question.");
    }

    adjustments.push(option.scoreAdjustment);
  }

  for (const question of QUESTIONS) {
    if (!seenQuestions.has(question.id)) {
      throw new ScoringError("Some required questions are still unanswered.");
    }
  }

  const score = applyAdjustments(adjustments);
  return getResultForScore(score);
}
