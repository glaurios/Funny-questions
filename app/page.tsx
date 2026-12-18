import { QuizApp } from "@/components/QuizApp";
import { getPublicQuestions } from "@/lib/public-questions";

export default function Home() {
  const questions = getPublicQuestions();
  return <QuizApp questions={questions} />;
}
