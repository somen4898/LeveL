"use client";

import { useEffect } from "react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-[420px] text-center">
        <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
          SOMETHING WENT WRONG
        </span>
        <h1 className="font-[var(--font-display)] text-[42px] leading-[1.05] tracking-[-0.018em] mt-3">
          An error occurred.
        </h1>
        <p className="font-[var(--font-display)] italic text-[16px] text-ink-3 mt-3">
          The system encountered an unexpected issue. You can try again or return to today.
        </p>
        <div className="flex gap-3 mt-6 justify-center">
          <button
            onClick={reset}
            className="px-[18px] py-[11px] bg-card text-ink-2 border border-hair rounded-[7px] text-[13px] font-medium cursor-pointer hover:bg-paper transition-colors"
          >
            Try again
          </button>
          <a
            href="/today"
            className="px-[18px] py-[11px] bg-ember text-white border border-ember rounded-[7px] text-[13px] font-medium no-underline hover:bg-ember-d transition-colors"
          >
            Back to today
          </a>
        </div>
      </div>
    </div>
  );
}
