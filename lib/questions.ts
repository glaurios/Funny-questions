import "server-only";
import { validateMultipleChoiceQuestions } from "@/lib/question-validation";
import type { OptionLabel } from "@/lib/quiz-types";

export type SecretOption = {
  id: string;
  label: OptionLabel;
  text: string;
  scoreAdjustment: number;
};

export type SecretQuestion = {
  id: string;
  kind: "multiple-choice";
  text: string;
  options: [SecretOption, SecretOption, SecretOption, SecretOption];
};

export const QUESTIONS: SecretQuestion[] = [
  { id: "q-shirt", kind: "multiple-choice", text: "The group chat says 'dress like the main character.' You grab:", options: [
    { id: "q-shirt-a", label: "A", text: "The comfiest thing within arm's reach", scoreAdjustment: -10 },
    { id: "q-shirt-b", label: "B", text: "A fit planned three business days ago", scoreAdjustment: -5 },
    { id: "q-shirt-c", label: "C", text: "Something that says 'I have a reservation'", scoreAdjustment: 10 },
    { id: "q-shirt-d", label: "D", text: "A cape. No follow-up questions.", scoreAdjustment: 25 },
  ] },
  { id: "q-entrance", kind: "multiple-choice", text: "Your friend texts 'we need to talk.' You:", options: [
    { id: "q-entrance-a", label: "A", text: "Reply 'about what??' immediately", scoreAdjustment: 10 },
    { id: "q-entrance-b", label: "B", text: "Call before the typing bubble appears", scoreAdjustment: 10 },
    { id: "q-entrance-c", label: "C", text: "Put the phone down and enter witness protection", scoreAdjustment: -1 },
    { id: "q-entrance-d", label: "D", text: "Send a calendar invite titled 'THE TALK'", scoreAdjustment: 25 },
  ] },
  { id: "q-karaoke", kind: "multiple-choice", text: "The aux cord lands in your lap. What's the move?", options: [
    { id: "q-karaoke-a", label: "A", text: "A song everyone knows the words to", scoreAdjustment: 15 },
    { id: "q-karaoke-b", label: "B", text: "A dramatic ballad for the car windows", scoreAdjustment: 25 },
    { id: "q-karaoke-c", label: "C", text: "A deep cut, followed by a TED Talk", scoreAdjustment: 10 },
    { id: "q-karaoke-d", label: "D", text: "Hand the aux back like it's cursed", scoreAdjustment: 15 },
  ] },
  { id: "q-weekend", kind: "multiple-choice", text: "Your perfect weekend includes:", options: [
    { id: "q-weekend-a", label: "A", text: "One errand and a legally protected nap", scoreAdjustment: -2 },
    { id: "q-weekend-b", label: "B", text: "A little adventure, snacks packed", scoreAdjustment: 0 },
    { id: "q-weekend-c", label: "C", text: "Brunch that becomes a three-hour event", scoreAdjustment: 15 },
    { id: "q-weekend-d", label: "D", text: "Reorganizing one drawer with huge ambition", scoreAdjustment: 5 },
  ] },
  { id: "q-sunglasses", kind: "multiple-choice", text: "It's 2 a.m. and you hear a mysterious noise. You:", options: [
    { id: "q-sunglasses-a", label: "A", text: "Investigate with a broom like a detective", scoreAdjustment: 5 },
    { id: "q-sunglasses-b", label: "B", text: "Pretend you heard absolutely nothing", scoreAdjustment: -1 },
    { id: "q-sunglasses-c", label: "C", text: "Wake the whole house for backup", scoreAdjustment: 15 },
    { id: "q-sunglasses-d", label: "D", text: "Ask the noise to please identify itself", scoreAdjustment: 8 },
  ] },
  { id: "q-exit", kind: "multiple-choice", text: "How do you leave a party that has gone on for too long?", options: [
    { id: "q-exit-a", label: "A", text: "Vanish quietly like a polite magician", scoreAdjustment: -3 },
    { id: "q-exit-b", label: "B", text: "Say goodbye to every person individually", scoreAdjustment: 10 },
    { id: "q-exit-c", label: "C", text: "Announce 'I'm leaving' four times", scoreAdjustment: 15 },
    { id: "q-exit-d", label: "D", text: "Pretend you have to feed a very real plant", scoreAdjustment: 2 },
  ] },
  { id: "q-grocery", kind: "multiple-choice", text: "Choose your role during a zombie movie:", options: [
    { id: "q-grocery-a", label: "A", text: "The planner with a color-coded escape route", scoreAdjustment: 5 },
    { id: "q-grocery-b", label: "B", text: "The one asking if zombies can swim", scoreAdjustment: 0 },
    { id: "q-grocery-c", label: "C", text: "The hero who absolutely should not split up", scoreAdjustment: 50 },
    { id: "q-grocery-d", label: "D", text: "The person who brought emergency snacks", scoreAdjustment: -10 },
  ] },
  { id: "q-playlist", kind: "multiple-choice", text: "Your playlist title would be:", options: [
    { id: "q-playlist-a", label: "A", text: "Songs for existing", scoreAdjustment: 3 },
    { id: "q-playlist-b", label: "B", text: "Definitely not a cry playlist", scoreAdjustment: 0 },
    { id: "q-playlist-c", label: "C", text: "Bangers (volume: legally concerning)", scoreAdjustment: -12 },
    { id: "q-playlist-d", label: "D", text: "Main Character: The Soundtrack", scoreAdjustment: 15 },
  ] },
  { id: "q-hypothetical", kind: "multiple-choice", text: "A tiny inconvenience ruins your day. What happened?", options: [
    { id: "q-hypothetical-a", label: "A", text: "The video buffered at the best part", scoreAdjustment: 10 },
    { id: "q-hypothetical-b", label: "B", text: "My snack fell, filling side down", scoreAdjustment: 0 },
    { id: "q-hypothetical-c", label: "C", text: "Someone said 'calm down'", scoreAdjustment: 3 },
    { id: "q-hypothetical-d", label: "D", text: "The group chat made plans without a poll", scoreAdjustment: 0 },
  ] },
  { id: "q-shoes", kind: "multiple-choice", text: "The waiter asks if anyone has a question about the menu. You:", options: [
    { id: "q-shoes-a", label: "A", text: "Order the usual, despite never being here", scoreAdjustment: -4 },
    { id: "q-shoes-b", label: "B", text: "Ask what the waiter recommends", scoreAdjustment: 3 },
    { id: "q-shoes-c", label: "C", text: "Request a full tasting menu for the table", scoreAdjustment: 11 },
    { id: "q-shoes-d", label: "D", text: "Ask if the menu has a secret menu", scoreAdjustment: 5 },
  ] },
  { id: "q-photo", kind: "multiple-choice", text: "The camera comes up. What's your move?", options: [
    { id: "q-photo-a", label: "A", text: "Smile before anyone counts down", scoreAdjustment: 10 },
    { id: "q-photo-b", label: "B", text: "Blink in every single picture", scoreAdjustment: 0 },
    { id: "q-photo-c", label: "C", text: "Ask for one more, then one more", scoreAdjustment: 10 },
    { id: "q-photo-d", label: "D", text: "Become the unpaid photographer", scoreAdjustment: 9 },
  ] },
  { id: "q-reaction", kind: "multiple-choice", text: "Your friend sends a 12-minute voice note. You:", options: [
    { id: "q-reaction-a", label: "A", text: "Listen at 2x speed like a podcast", scoreAdjustment: -4 },
    { id: "q-reaction-b", label: "B", text: "Send back 'I'm seated'", scoreAdjustment: 2 },
    { id: "q-reaction-c", label: "C", text: "Take notes and prepare a follow-up", scoreAdjustment: 8 },
    { id: "q-reaction-d", label: "D", text: "Reply with a voice note of equal runtime", scoreAdjustment: 5 },
  ] },
];

export const OPTIONAL_SHORT_QUESTION = {
  id: "q-optional-energy",
  kind: "short-answer" as const,
  text: "Optional: in three words, describe your walking-into-a-room energy.",
  optional: true as const,
};

validateMultipleChoiceQuestions(QUESTIONS);
