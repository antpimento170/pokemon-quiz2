import type { Question } from "@/data/questions";
import { CheckCircle2, XCircle } from "lucide-react";

const LABELS = ["A", "B", "C", "D"];

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  score: number;
  onSelect: (index: number) => void;
  onNext: () => void;
}

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  score,
  onSelect,
  onNext,
}: QuestionCardProps) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const hasAnswered = selectedAnswer !== null;
  const isLast = currentIndex + 1 === totalQuestions;

  function getButtonClass(index: number): string {
    const base =
      "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 font-body font-medium text-left text-sm transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ";
    if (!hasAnswered) {
      return `${base}border-border bg-card text-card-foreground hover:border-accent hover:bg-accent/10 cursor-pointer`;
    }
    if (index === question.correctIndex) {
      return `${base}border-transparent bg-green-500/15 text-green-700 dark:text-green-400 cursor-default`;
    }
    if (index === selectedAnswer) {
      return `${base}border-transparent bg-destructive/15 text-destructive cursor-default`;
    }
    return `${base}border-border bg-card text-muted-foreground opacity-60 cursor-default`;
  }

  return (
    <div className="flex flex-col gap-0" data-ocid="question.card">
      {/* Progress + score header */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-body text-sm font-semibold text-muted-foreground">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <span
          className="font-display text-sm font-bold px-3 py-1 rounded-full bg-secondary/30 text-secondary-foreground"
          data-ocid="question.score"
        >
          Score: {score}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-2 bg-muted rounded-full overflow-hidden mb-5"
        role="progressbar"
        tabIndex={0}
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
      >
        <div
          className="h-full bg-secondary rounded-full transition-smooth"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Category badge */}
      <span className="inline-flex self-start font-body text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/15 text-accent mb-3">
        {question.category}
      </span>

      {/* Question text */}
      <h2 className="font-display font-bold text-xl text-card-foreground leading-snug mb-6">
        {question.question}
      </h2>

      {/* Answer options */}
      <div className="flex flex-col gap-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(index)}
            disabled={hasAnswered}
            data-ocid={`question.option.${index + 1}`}
            className={getButtonClass(index)}
            aria-pressed={selectedAnswer === index}
          >
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-display font-bold">
              {LABELS[index]}
            </span>
            <span className="flex-1 min-w-0">{option}</span>
            {hasAnswered && index === question.correctIndex && (
              <CheckCircle2 className="flex-shrink-0 w-5 h-5 text-green-500" />
            )}
            {hasAnswered &&
              index === selectedAnswer &&
              index !== question.correctIndex && (
                <XCircle className="flex-shrink-0 w-5 h-5 text-destructive" />
              )}
          </button>
        ))}
      </div>

      {/* Next button (shown after answering) */}
      {hasAnswered && (
        <button
          type="button"
          onClick={onNext}
          data-ocid="question.next_button"
          className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-base tracking-wide shadow-md hover:opacity-90 active:scale-95 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {isLast ? "See Results" : "Next Question"}
        </button>
      )}
    </div>
  );
}
