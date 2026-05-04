import { QuestionCard } from "@/components/QuestionCard";
import { ResultsScreen } from "@/components/ResultsScreen";
import { StartScreen } from "@/components/StartScreen";
import { useQuiz } from "@/hooks/useQuiz";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      data-ocid="theme.toggle"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-9 h-9 rounded-full flex items-center justify-center bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

export function QuizApp() {
  const quiz = useQuiz();

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="quiz.page"
    >
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-display text-xl font-bold tracking-tight">
            Poké<span className="text-accent">Quiz</span>
          </span>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-start justify-center px-4 py-8">
        <div className="w-full max-w-lg bg-card rounded-3xl shadow-lg border border-border p-6">
          {quiz.state === "start" && <StartScreen onStart={quiz.startQuiz} />}
          {quiz.state === "playing" && quiz.currentQuestion && (
            <QuestionCard
              question={quiz.currentQuestion}
              currentIndex={quiz.currentIndex}
              totalQuestions={quiz.totalQuestions}
              selectedAnswer={quiz.selectedAnswer}
              score={quiz.score}
              onSelect={quiz.selectAnswer}
              onNext={quiz.nextQuestion}
            />
          )}
          {quiz.state === "results" && (
            <ResultsScreen
              score={quiz.score}
              total={quiz.totalQuestions}
              onRestart={quiz.restartQuiz}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border py-4">
        <p className="text-center font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
