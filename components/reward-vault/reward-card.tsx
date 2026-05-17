"use client";

import { getWindowForDay } from "@/lib/domain/chain";
import { Card } from "@/components/ui/card";
import type { RewardDetail } from "@/types";

interface RewardCardProps {
  reward: RewardDetail;
  currentDay: number;
  qualifiedDays: number[];
  onClaim: (reward: RewardDetail) => void;
}

export function RewardCard({ reward: r, currentDay, qualifiedDays, onClaim }: RewardCardProps) {
  function getQualifyingInWindow(scheduledDay: number): number {
    const w = getWindowForDay(scheduledDay);
    return qualifiedDays.filter((d) => d >= w.windowStart && d <= w.windowEnd).length;
  }

  const qualInWindow = getQualifyingInWindow(r.scheduled_day);
  const w = getWindowForDay(r.scheduled_day);
  const isQualifying =
    currentDay >= w.windowStart && currentDay <= w.windowEnd && r.status !== "claimed";
  const isClaimable = currentDay >= r.scheduled_day && qualInWindow >= 15 && r.status !== "claimed";

  return (
    <Card
      shadow={isQualifying ? "none" : "card"}
      className={`overflow-hidden relative ${
        isQualifying ? "border-ember shadow-[0_0_0_3px_#fbeadb]" : ""
      }`}
    >
      {/* Image placeholder */}
      <div className="h-[130px] bg-gradient-to-br from-paper-2 to-bone border-b border-hair-2 flex items-center justify-center text-ink-4 font-[var(--font-tactical)] text-[10px] tracking-[0.12em] uppercase">
        REWARD IMAGE · D{r.scheduled_day}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2">
          <span className="font-[var(--font-tactical)] text-[9px] tracking-[0.14em] uppercase px-[7px] py-[3px] border border-ink rounded text-ink font-semibold">
            DAY {r.scheduled_day}
          </span>
          <span className="font-[var(--font-tactical)] text-[9px] tracking-[0.14em] uppercase px-[7px] py-[3px] border border-hair rounded text-ink-3 font-semibold">
            {r.tier.toUpperCase()}
          </span>
          <div className="flex-1" />
          {r.status === "claimed" && (
            <span className="font-[var(--font-tactical)] text-[9px] tracking-[0.14em] uppercase px-[7px] py-[3px] bg-moss text-white rounded font-semibold">
              CLAIMED
            </span>
          )}
          {isQualifying && r.status !== "claimed" && (
            <span className="font-[var(--font-tactical)] text-[9px] tracking-[0.14em] uppercase px-[7px] py-[3px] bg-ember text-white rounded font-semibold">
              QUALIFYING
            </span>
          )}
        </div>
        <h3
          className={`font-[var(--font-display)] text-[22px] leading-[1.15] mt-3 text-ink ${
            r.tier === "big" ? "italic" : ""
          }`}
        >
          {r.name}
        </h3>
        <div className="flex items-center justify-between mt-2.5">
          <span className="font-[var(--font-tactical)] text-[13px] text-ink-2 tabular-nums">
            {r.price_amount ? `${r.price_currency ?? "₹"}${r.price_amount.toLocaleString()}` : "-"}
          </span>
          <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
            UNLOCKS · DAY {r.scheduled_day}
          </span>
        </div>

        {isQualifying && r.status !== "claimed" && (
          <div className="mt-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
                WINDOW · {qualInWindow} / 15 DAYS
              </span>
              <span className="font-[var(--font-tactical)] text-[11px] text-ember font-semibold">
                {Math.max(0, 15 - qualInWindow)} to go
              </span>
            </div>
            <div className="h-1.5 bg-hair-2 rounded-full relative overflow-hidden">
              <span
                className="absolute left-0 top-0 bottom-0 bg-ember rounded-full"
                style={{ width: `${Math.min(100, (qualInWindow / 15) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {isClaimable && (
          <button
            onClick={() => onClaim(r)}
            className="w-full mt-3.5 py-2.5 bg-ember text-white rounded-[7px] text-[13px] font-medium cursor-pointer shadow-[0_1px_0_#a04e1f,0_4px_12px_rgba(196,98,45,0.25)] hover:bg-ember-d transition-colors"
          >
            Claim reward →
          </button>
        )}

        {r.status === "claimed" && r.claimed_at && (
          <p className="font-[var(--font-ui)] text-[11.5px] text-ink-3 leading-[1.5] mt-3.5">
            Claimed{" "}
            {new Date(r.claimed_at).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
            })}
            .
          </p>
        )}

        {r.status !== "claimed" && !isQualifying && (
          <p className="font-[var(--font-ui)] text-[11.5px] text-ink-3 leading-[1.5] mt-3.5">
            Window opens day {r.scheduled_day - 17}. Need 15 of 18 qualifying days.
          </p>
        )}
      </div>
    </Card>
  );
}
