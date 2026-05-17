"use client";

interface Props {
  newLevel: number;
  reasoning: string;
  onContinue: () => void;
}

export function ConfirmedStep({ newLevel, reasoning, onContinue }: Props) {
  return (
    <div className="max-w-[520px] mx-auto text-center">
      <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
        LEVEL UP
      </span>
      <h1 className="font-[var(--font-display)] text-[64px] leading-[1] tracking-[-0.02em] mt-4">
        Level {String(newLevel).padStart(2, "0")}
      </h1>
      <p className="font-[var(--font-display)] italic text-[16px] text-ink-3 mt-3">{reasoning}</p>
      <a
        href="/today"
        onClick={(e) => {
          e.preventDefault();
          onContinue();
        }}
        className="mt-8 inline-flex items-center justify-center h-12 px-8 bg-ember text-white rounded-[8px] font-[var(--font-ui)] text-[14px] font-semibold hover:bg-ember-d transition-colors no-underline"
      >
        Continue &rarr;
      </a>
    </div>
  );
}
