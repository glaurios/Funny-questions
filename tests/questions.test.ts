import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/lib/questions";
import { getPublicQuestions } from "@/lib/public-questions";
import { validateMultipleChoiceQuestions } from "@/lib/question-validation";

describe("question configuration", () => {
  it("requires exactly four A/B/C/D options", () => {
    expect(() => validateMultipleChoiceQuestions(QUESTIONS)).not.toThrow();
    for (const question of QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.options.map((option) => option.label)).toEqual([
        "A",
        "B",
        "C",
        "D",
      ]);
    }
  });

  it("rejects a question that does not have four options", () => {
    expect(() =>
      validateMultipleChoiceQuestions([
        {
          id: "broken",
          text: "Oops",
          options: [
            { id: "a", label: "A", text: "A" },
            { id: "b", label: "B", text: "B" },
            { id: "c", label: "C", text: "C" },
          ],
        },
      ]),
    ).toThrow(/exactly 4 options/);
  });

  it("never exposes score weights on public questions", () => {
    const publicQuestions = getPublicQuestions();
    expect(JSON.stringify(publicQuestions)).not.toContain("scoreAdjustment");
    expect(JSON.stringify(publicQuestions)).not.toMatch(/"score"\s*:/);
  });
});
