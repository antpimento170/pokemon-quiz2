import { RotateCcw, Trophy } from "lucide-react";

interface ResultsScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
}

function getRank(pct: number): { label: string; emoji: string; color: string } {
  if (pct === 100)
    return { label: "Pokémon Master!", emoji: "🏆", color: "text-secondary" };
  if (pct >= 80)
    return { label: "Expert Trainer", emoji: "⭐", color: "text-accent" };
  if (pct >= 60)
    return { label: "Pokémon Trainer", emoji: "✨", color: "text-primary" };
  if (pct >= 40)
    return {
      label: "Rookie Trainer",
      emoji: "🌱",
      color: "text-muted-foreground",
    };
  return {
    label: "Keep Training!",
    emoji: "💪",
    color: "text-muted-foreground",
  };
}

export function ResultsScreen({ score, total, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / total) * 100);
  const rank = getRank(percentage);
  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="flex flex-col items-center gap-7 text-center"
      data-ocid="results.section"
    >
      <div className="space-y-1">
        <h2 className="font-display text-3xl font-bold text-card-foreground">
          Quiz Complete!
        </h2>
        <p className="font-body text-muted-foreground text-sm">
          Here's how you did
        </p>
      </div>

      {/* Circular score ring */}
      <div className="relative w-36 h-36">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 120 120"
          role="img"
          aria-label={`Score: ${score} out of ${total}`}
        >
          <title>{`Score: ${score} out of ${total}`}</title>
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-muted"
          />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            className="text-secondary transition-smooth"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-4xl font-bold text-card-foreground">
            {score}
          </span>
          <span className="font-body text-xs text-muted-foreground">
            out of {total}
          </span>
        </div>
      </div>

      {/* Rank badge */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-3xl" role="img" aria-label={rank.label}>
          {rank.emoji}
        </span>
        <p className={`font-display text-xl font-bold ${rank.color}`}>
          {rank.label}
        </p>
        <p className="font-body text-sm text-muted-foreground">
          You scored{" "}
          <span className="font-semibold text-card-foreground">
            {percentage}%
          </span>
        </p>
      </div>

      {/* Score breakdown */}
      <div className="w-full max-w-xs grid grid-cols-2 gap-3">
        <div className="flex flex-col items-center gap-1 bg-green-500/10 rounded-xl p-4">
          <span className="font-display text-2xl font-bold text-green-600 dark:text-green-400">
            {score}
          </span>
          <span className="font-body text-xs text-muted-foreground">
            Correct
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-destructive/10 rounded-xl p-4">
          <span className="font-display text-2xl font-bold text-destructive">
            {total - score}
          </span>
          <span className="font-body text-xs text-muted-foreground">
            Incorrect
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        data-ocid="results.restart_button"
        className="w-full max-w-xs py-4 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-base tracking-wide shadow-md hover:opacity-90 active:scale-95 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-5 h-5" />
        Restart Quiz
      </button>
    </div>
  );
}
