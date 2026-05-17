"use client";

import { getWindowForDay } from "@/lib/domain/chain";
import { Card } from "@/components/ui/card";
import type { RewardDetail } from "@/types";

interface NinetyDayRailProps {
  rewards: RewardDetail[];
  currentDay: number;
  qualifiedDays: number[];
}

export function NinetyDayRail({ rewards, currentDay, qualifiedDays }: NinetyDayRailProps) {
  function getQualifyingInWindow(scheduledDay: number): number {
    const w = getWindowForDay(scheduledDay);
    return qualifiedDays.filter((d) => d >= w.windowStart && d <= w.windowEnd).length;
  }

  return (
    <Card variant="dark" className="p-7 border-0">
      <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-4">
        The 90-day rail
      </span>
      <div className="mt-6 relative h-[100px]">
        {/* Base rail */}
        <div className="absolute left-0 right-0 top-[50px] h-0.5 bg-[#3a342d]" />
        {/* Progress */}
        <div
          className="absolute left-0 top-[50px] h-0.5 bg-ember"
          style={{ width: `${(currentDay / 90) * 100}%` }}
        />
        {/* Now marker */}
        <div
          className="absolute top-[38px] flex flex-col items-center -translate-x-1/2"
          style={{ left: `${(currentDay / 90) * 100}%` }}
        >
          <span className="font-[var(--font-tactical)] text-[9px] text-ember-l tracking-[0.14em]">
            NOW · D{currentDay}
          </span>
          <div className="w-3.5 h-3.5 rounded-full bg-ember border-2 border-ink mt-1" />
        </div>
        {/* Reward markers */}
        {rewards.map((r) => {
          const pct = (r.scheduled_day / 90) * 100;
          const isClaimed = r.status === "claimed";
          const isQual =
            r.status === "qualifying" || (getQualifyingInWindow(r.scheduled_day) > 0 && !isClaimed);
          return (
            <div
              key={r.id}
              className="absolute top-[44px] flex flex-col items-center w-[60px] -translate-x-1/2"
              style={{ left: `${pct}%` }}
            >
              <div
                className={`rounded ${r.tier === "big" ? "w-[18px] h-[18px] rounded-[4px]" : "w-3 h-3 rounded-[3px]"} ${
                  isClaimed
                    ? "bg-ember border-[1.5px] border-ember"
                    : isQual
                      ? "bg-bone border-[1.5px] border-ember"
                      : "border-[1.5px] border-dashed border-ink-3"
                }`}
              />
              <span className="font-[var(--font-tactical)] text-[9px] text-ink-4 tracking-[0.1em] mt-2">
                D{r.scheduled_day}
              </span>
              <span className="font-[var(--font-tactical)] text-[9px] text-bone mt-0.5">
                {r.tier.toUpperCase()}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
