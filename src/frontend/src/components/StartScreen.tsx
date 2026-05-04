interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div
      className="flex flex-col items-center gap-8 text-center"
      data-ocid="start.section"
    >
      {/* Pokéball icon */}
      <div
        className="relative w-28 h-28 rounded-full bg-primary shadow-lg flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-px bg-primary-foreground/40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border-4 border-primary-foreground/40 z-10" />
        <div className="absolute top-0 left-0 w-full h-1/2 rounded-t-full bg-primary" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 rounded-b-full bg-card" />
      </div>

      <div className="space-y-3">
        <h1 className="font-display text-5xl font-bold text-primary tracking-tight">
          Poké<span className="text-accent">Quiz</span>
        </h1>
        <p className="font-body text-muted-foreground text-base max-w-xs">
          Test your Pokémon knowledge across types, evolutions, and generation
          facts!
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
        {[
          { emoji: "⚡", label: "Type Matchups" },
          { emoji: "🔄", label: "Evolutions" },
          { emoji: "📚", label: "Gen Facts" },
        ].map(({ emoji, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 bg-muted rounded-xl p-3"
          >
            <span className="text-2xl" role="img" aria-label={label}>
              {emoji}
            </span>
            <span className="text-xs font-body font-medium text-muted-foreground leading-tight text-center">
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="w-full max-w-xs space-y-2">
        <button
          type="button"
          onClick={onStart}
          data-ocid="start.primary_button"
          className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-lg tracking-wide shadow-md hover:opacity-90 active:scale-95 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Begin Quiz
        </button>
        <p className="text-xs text-muted-foreground font-body">
          10 questions · multiple choice
        </p>
      </div>
    </div>
  );
}
