"use client";

import { CoreCard } from "./core-card";
import { TacticalLabel } from "@/components/ui/tactical-label";
import { useTimeRemaining } from "@/hooks/use-time-remaining";
import { romanNumeral, padTwo } from "@/lib/utils/format";
import type { Core, Subtask, TaskCompletion } from "@/types";
import type { ExercisePlanView } from "@/types";

interface Props {
  scheduledCores: Core[];
  subtasks: Subtask[];
  completions: TaskCompletion[];
  currentLevel: number;
  coresComplete: number;
  onToggle: (subtaskId: string, completed: boolean) => void;
  exercisePlan?: ExercisePlanView;
}

export function HeroContract({
  scheduledCores,
  subtasks,
  completions,
  currentLevel,
  coresComplete,
  onToggle,
  exercisePlan,
}: Props) {
  const { hours: hoursLeft, minutes: minsLeft } = useTimeRemaining();

  return (
    <div className="bg-card border border-hair rounded-[10px] p-7 shadow-[var(--shadow-md)]">
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <TacticalLabel>
            Today&apos;s contract · {coresComplete} of {scheduledCores.length} complete
          </TacticalLabel>
          <h2 className="font-[var(--font-display)] text-[38px] leading-[1.05] tracking-[-0.018em] mt-2.5">
            {scheduledCores.length - coresComplete === 0 ? (
              "All cores closed."
            ) : (
              <>
                {scheduledCores.length - coresComplete === 1
                  ? "One core"
                  : `${scheduledCores.length - coresComplete} cores`}{" "}
                left.{" "}
                <em className="italic text-ink-3">
                  The day qualifies when all{" "}
                  {scheduledCores.length === 3 ? "three" : scheduledCores.length} close.
                </em>
              </>
            )}
          </h2>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
            DAY ENDS IN
          </span>
          <span className="font-[var(--font-tactical)] text-[28px] font-semibold tabular-nums mt-0.5">
            {padTwo(hoursLeft)} : {padTwo(minsLeft)}
          </span>
        </div>
      </div>

      {/* Core cards grid */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {scheduledCores.map((core, i) => {
          const coreSubs = subtasks.filter(
            (s) =>
              s.core_id === core.id &&
              s.active_from_level <= currentLevel &&
              (s.active_until_level === null || s.active_until_level >= currentLevel)
          );
          const allDone = coreSubs.every((s) =>
            completions.some((c) => c.subtask_id === s.id && c.completed)
          );

          return (
            <CoreCard
              key={core.id}
              numeral={romanNumeral(i + 1)}
              name={core.kind.charAt(0).toUpperCase() + core.kind.slice(1)}
              target={
                core.kind === "body"
                  ? "Structured lift · 45 min"
                  : core.kind === "fuel"
                    ? "Surplus + protein"
                    : "LeetCode OR 60-min focus"
              }
              done={allDone}
              subtasks={coreSubs}
              completions={completions}
              onToggle={onToggle}
              {...(core.kind === "body" && exercisePlan ? { exercisePlan } : {})}
            />
          );
        })}
      </div>
    </div>
  );
}
