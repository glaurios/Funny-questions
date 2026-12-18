import { brand } from "@/lib/brand";
import type { QuizResult } from "@/lib/quiz-types";

export function buildShareText(
  nickname: string,
  result: QuizResult,
  url?: string,
) {
  const who = nickname.trim() || "Someone";
  const link = url ? `\n${url}` : "";
  return `${who} scored ${result.score}% on ${brand.name}.\n${result.title}\n${result.message}\nEntertainment only — not a real test.${link}`;
}

export async function shareResult(text: string): Promise<"shared" | "copied"> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    await navigator.share({
      title: brand.name,
      text,
      url: window.location.origin,
    });
    return "shared";
  }

  await navigator.clipboard.writeText(text);
  return "copied";
}
