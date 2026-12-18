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
    [0, "Your schedule has a strong rest-and-snack policy.", false],
    [4, "Your schedule has a strong rest-and-snack policy.", false],
    [5, "A tiny sparkle appeared, then played it cool.", false],
    [9, "A tiny sparkle appeared, then played it cool.", false],
    [10, "You have lore. We just have not unlocked it yet.", false],
    [19, "You have lore. We just have not unlocked it yet.", false],
    [20, "You arrived prepared and somehow brought extra napkins.", false],
    [29, "You arrived prepared and somehow brought extra napkins.", false],
    [30, "You have notes. The notes have notes.", false],
    [39, "You have notes. The notes have notes.", false],
    [40, "There are at least three side quests happening here.", false],
    [49, "There are at least three side quests happening here.", false],
    [50, "The room has noticed you. The room has filed a report.", false],
    [95, "The room has noticed you. The room has filed a report.", false],
    [96, "The meter has requested a dramatic pause.", true],
    [100, "The meter has requested a dramatic pause.", true],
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
