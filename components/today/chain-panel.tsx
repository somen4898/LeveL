import { RewardWindowStrip } from "./reward-window-strip";
import type { Reward } from "@/types";

interface Props {
  windowDays: ("q" | "m" | "t" | "f")[];
  activeWindow: { windowStart: number; windowEnd: number } | null;
  qualifyingDays: number;
  nextReward: Reward | undefined;
  currentDay: number;
}

export function ChainPanel({
  windowDays,
  activeWindow,
  qualifyingDays,
  nextReward,
  currentDay,
}: Props) {
  return (
    <div className="bg-card border border-hair rounded-[10px] p-[22px_26px] shadow-[var(--shadow-card)]">
      <RewardWindowStrip
        cells={windowDays}
        label={
          activeWindow
            ? `Reward window · ${activeWindow.windowStart} → ${activeWindow.windowEnd}`
            : "No active window"
        }
        sub={activeWindow ? `${qualifyingDays} of 18 days · need 15 to claim` : ""}
      />
      <hr className="border-none h-px bg-hair-2 my-4" />
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
            NEXT REWARD
          </span>
          <span className="text-[14px] font-semibold mt-[3px]">
            {nextReward ? `Day ${nextReward.scheduled_day} · ${nextReward.name}` : "All claimed"}
          </span>
        </div>
        <div className="flex-1" />
        {nextReward && (
          <div className="flex flex-col items-end">
            <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
              QUALIFIES IN
            </span>
            <span className="font-[var(--font-tactical)] text-[16px] font-semibold tabular-nums">
              {Math.max(0, nextReward.scheduled_day - currentDay)} days
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
