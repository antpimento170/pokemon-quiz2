import { questions } from "@/data/questions";
import { useCallback, useState } from "react";

export type QuizState = "start" | "playing" | "results";

export interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  correct: boolean;
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const startQuiz = useCallback(() => {
    setState("playing");
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswers([]);
  }, []);

  const selectAnswer = useCallback(
    (index: number) => {
      if (selectedAnswer !== null) return;
      const correct = index === currentQuestion.correctIndex;
      setSelectedAnswer(index);
      if (correct) setScore((s) => s + 1);
      setAnswers((prev) => [
        ...prev,
        { questionId: currentQuestion.id, selectedIndex: index, correct },
      ]);
    },
    [selectedAnswer, currentQuestion],
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      setState("results");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
  }, [currentIndex, totalQuestions]);

  const restartQuiz = useCallback(() => {
    setState("start");
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswers([]);
  }, []);

  return {
    state,
    currentQuestion,
    currentIndex,
    totalQuestions,
    score,
    selectedAnswer,
    answers,
    startQuiz,
    selectAnswer,
    nextQuestion,
    restartQuiz,
  };
}
