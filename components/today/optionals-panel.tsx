"use client";

import { OptionalRow } from "./optional-row";
import { TacticalLabel } from "@/components/ui/tactical-label";
import type { Optional, TaskCompletion, ReasoningEntry } from "@/types";

interface Props {
  optionals: Optional[];
  completions: TaskCompletion[];
  reasoningEntries: ReasoningEntry[];
  onMarkDone: (optionalId: string) => void;
  onSkip: (optionalId: string, label: string) => void;
}

export function OptionalsPanel({
  optionals,
  completions,
  reasoningEntries,
  onMarkDone,
  onSkip,
}: Props) {
  return (
    <div className="bg-card border border-hair rounded-[10px] p-[22px_26px] shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between">
        <TacticalLabel>Optional · today</TacticalLabel>
        <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
          SKIPS REQUIRE A 50-CHAR REASON
        </span>
      </div>
      <div className="mt-3.5">
        {optionals.length === 0 ? (
          <p className="text-[13px] text-ink-3 italic">
            No optionals unlocked yet. Level up to unlock your first.
          </p>
        ) : (
          optionals.map((opt, i) => {
            const done = completions.some((c) => c.optional_id === opt.id && c.completed);
            const hasReason = reasoningEntries.some((r) => r.optional_id === opt.id);

            return (
              <OptionalRow
                key={opt.id}
                label={opt.label}
                done={done}
                streak={opt.consecutive_skip_count}
                isLockedIn={opt.is_locked_in_today}
                hasReason={hasReason}
                isLast={i === optionals.length - 1}
                onMarkDone={() => onMarkDone(opt.id)}
                onSkip={() => onSkip(opt.id, opt.label)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
