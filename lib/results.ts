import "server-only";
import type { QuizResult } from "@/lib/quiz-types";

export function getResultForScore(score: number): QuizResult {
  if (score > 95) {
    return {
      score,
      title: "The Main Character Emergency",
      message: "The meter has requested a dramatic pause.",
      supportingLine: "A completely made-up verdict from a machine with glitter in its gears.",
      triggerReveal: true,
    };
  }
  if (score >= 50) {
    return {
      score,
      title: "CEO of Making an Entrance",
      message: "The room has noticed you. The room has filed a report.",
      supportingLine: "Your imaginary sash is in the mail.",
      triggerReveal: false,
    };
  }
  if (score >= 40) {
    return {
      score,
      title: "Certified Plot Thickener",
      message: "There are at least three side quests happening here.",
      supportingLine: "The meter is squinting at its own paperwork.",
      triggerReveal: false,
    };
  }
  if (score >= 30) {
    return {
      score,
      title: "The Group Chat's Creative Director",
      message: "You have notes. The notes have notes.",
      supportingLine: "A playful reading of your answers, not a reading of you.",
      triggerReveal: false,
    };
  }
  if (score >= 20) {
    return {
      score,
      title: "Snack Table Strategist",
      message: "You arrived prepared and somehow brought extra napkins.",
      supportingLine: "The meter respects the logistics.",
      triggerReveal: false,
    };
  }
  if (score >= 10) {
    return {
      score,
      title: "Mysterious Side Character",
      message: "You have lore. We just have not unlocked it yet.",
      supportingLine: "The glitter sensor has asked for another clue.",
      triggerReveal: false,
    };
  }
  if (score >= 5) {
    return {
      score,
      title: "Quietly Causing a Scene",
      message: "Low profile. High potential for a plot twist.",
      supportingLine: "A tiny sparkle appeared, then played it cool.",
      triggerReveal: false,
    };
  }
  return {
    score,
    title: "Chief Nap Officer",
    message: "Your schedule has a strong rest-and-snack policy.",
    supportingLine: "The meter has no notes. It is taking a nap too.",
    triggerReveal: false,
  };
}
