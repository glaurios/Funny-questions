import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/calculate/route";
import { GET } from "@/app/api/questions/route";
import { QUESTIONS } from "@/lib/questions";

describe("api responses", () => {
  it("does not return scoring weights from GET /api/questions", async () => {
    const response = await GET();
    const body = await response.json();
    expect(JSON.stringify(body)).not.toContain("scoreAdjustment");
  });

  it("does not return scoring weights from POST /api/calculate", async () => {
    const answers = QUESTIONS.map((question) => ({
      questionId: question.id,
      optionId: question.options[0].id,
    }));
    const response = await POST(
      new Request("http://localhost/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      }),
    );
    const body = await response.json();
    expect(JSON.stringify(body)).not.toContain("scoreAdjustment");
    expect(body).toHaveProperty("score");
    expect(body).toHaveProperty("message");
    expect(body).not.toHaveProperty("weights");
  });
});
