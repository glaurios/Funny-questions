import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/lib/questions";
import { getResultForScore } from "@/lib/results";
import {
  applyAdjustments,
  calculateFromAnswers,
  ScoringError,
} from "@/lib/scoring";
import { INITIAL_SCORE } from "@/lib/scoring-config";

describe("scoring engine", () => {
  it("starts every quiz at 0%", () => {
    expect(INITIAL_SCORE).toBe(0);
    expect(applyAdjustments([])).toBe(0);
  });

  it("adds positive adjustments", () => {
    expect(applyAdjustments([10, 5])).toBe(15);
  });

  it("supports negative adjustments", () => {
    expect(applyAdjustments([10, -2, 5, -1])).toBe(12);
  });

  it("never goes below 0%", () => {
    expect(applyAdjustments([-3, -40])).toBe(0);
  });

  it("never goes above 100%", () => {
    expect(applyAdjustments([80, 40])).toBe(100);
  });

  it("rejects an invalid question id", () => {
    expect(() =>
      calculateFromAnswers([
        { questionId: "not-real", optionId: QUESTIONS[0].options[0].id },
      ]),
    ).toThrow(ScoringError);
  });

  it("rejects an invalid answer id", () => {
    expect(() =>
      calculateFromAnswers([
        { questionId: QUESTIONS[0].id, optionId: "nope" },
      ]),
    ).toThrow(ScoringError);
  });

  it("rejects an answer that belongs to a different question", () => {
    expect(() =>
      calculateFromAnswers([
        { questionId: QUESTIONS[0].id, optionId: QUESTIONS[1].options[0].id },
      ]),
    ).toThrow(ScoringError);
  });

  it("calculates from trusted server weights", () => {
    const answers = QUESTIONS.map((question) => ({
      questionId: question.id,
      optionId: question.options[0].id,
    }));
    const expected = applyAdjustments(
      QUESTIONS.map((question) => question.options[0].scoreAdjustment),
    );
    expect(calculateFromAnswers(answers).score).toBe(expected);
  });
});

describe("result ranges", () => {
  const cases: Array<[number, string, boolean]> = [
    [0, "Congratulations, you are not gay.", false],
    [4, "Congratulations, you are not gay.", false],
    [5, "A tiny sparkle showed up, then immediately asked to leave.", false],
    [9, "A tiny sparkle showed up, then immediately asked to leave.", false],
    [10, "Hmm, maybe you might not be gay.", false],
    [19, "Hmm, maybe you might not be gay.", false],
    [20, "You need to do more exercise.", false],
    [29, "You need to do more exercise.", false],
    [30, "Mm, okay, not bad, but it doesn't mean you're straight tho.", false],
    [39, "Mm, okay, not bad, but it doesn't mean you're straight tho.", false],
    [40, "Still needs more testosterone.", false],
    [49, "Still needs more testosterone.", false],
    [50, "You're now under gay supervision.", false],
    [95, "You're now under gay supervision.", false],
    [96, "WHY ARE YOU GAY? 😭💀", true],
    [100, "WHY ARE YOU GAY? 😭💀", true],
  ];

  it.each(cases)(
    "maps %i%% to the correct message",
    (score, message, reveal) => {
      const result = getResultForScore(score);
      expect(result.message).toBe(message);
      expect(result.triggerReveal).toBe(reveal);
    },
  );
});
