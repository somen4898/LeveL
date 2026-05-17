"use client";

import { CheckinBanner } from "./checkin-banner";
import { HeroContract } from "./hero-contract";
import { OptionalsPanel } from "./optionals-panel";
import { ChainPanel } from "./chain-panel";
import { StatsRow } from "./stats-row";
import { SkipReasonModal } from "@/components/modals/skip-reason-modal";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useModal } from "@/hooks/use-modal";
import { getActiveRewardWindow } from "@/lib/domain/chain";
import type { Core, Subtask, TaskCompletion, Optional, ReasoningEntry, Reward } from "@/types";
import type { ExercisePlanView } from "@/types";

interface Props {
  cores: Core[];
  scheduledCores: Core[];
  subtasks: Subtask[];
  completions: TaskCompletion[];
  optionals: Optional[];
  reasoningEntries: ReasoningEntry[];
  rewards: Reward[];
  dailyLogId: string;
  currentDay: number;
  currentLevel: number;
  levelStreak: number;
  qualifyingDays: number;
  endDate: string;
  userId: string;
  checkedInToday: boolean;
  exercisePlan?: ExercisePlanView;
}

export function TodayContent({
  scheduledCores,
  subtasks,
  completions,
  optionals,
  reasoningEntries,
  rewards,
  dailyLogId,
  currentDay,
  currentLevel,
  levelStreak,
  qualifyingDays,
  endDate,
  userId,
  checkedInToday,
  exercisePlan,
}: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const skipModal = useModal<{ optionalId: string; label: string }>();

  const coresComplete = scheduledCores.filter((core) => {
    const coreSubs = subtasks.filter(
      (s) =>
        s.core_id === core.id &&
        s.active_from_level <= currentLevel &&
        (s.active_until_level === null || s.active_until_level >= currentLevel)
    );
    return coreSubs.every((s) => completions.some((c) => c.subtask_id === s.id && c.completed));
  }).length;

  async function toggleSubtask(subtaskId: string, completed: boolean) {
    const supabase = createClient();
    const existing = completions.find((c) => c.subtask_id === subtaskId);
    if (existing) {
      await supabase.from("task_completions").update({ completed }).eq("id", existing.id);
    } else {
      await supabase.from("task_completions").insert({
        daily_log_id: dailyLogId,
        user_id: userId,
        task_kind: "subtask" as const,
        subtask_id: subtaskId,
        completed,
      });
    }
    startTransition(() => router.refresh());
  }

  async function markOptionalDone(optionalId: string) {
    const supabase = createClient();
    const existing = completions.find((c) => c.optional_id === optionalId);
    if (existing) {
      await supabase.from("task_completions").update({ completed: true }).eq("id", existing.id);
    } else {
      await supabase.from("task_completions").insert({
        daily_log_id: dailyLogId,
        user_id: userId,
        task_kind: "optional" as const,
        optional_id: optionalId,
        completed: true,
      });
    }
    startTransition(() => router.refresh());
  }

  // Chain cells for the current reward window
  const activeWindow = getActiveRewardWindow(currentDay);
  const windowDays = activeWindow
    ? Array.from({ length: 18 }, (_, i) => {
        const day = activeWindow.windowStart + i;
        if (day > activeWindow.windowEnd) return "f";
        if (day === currentDay) return "t";
        if (day < currentDay) {
          return day <= qualifyingDays ? "q" : "m";
        }
        return "f";
      })
    : Array(18).fill("f");

  const nextReward = rewards.find((r) => r.status !== "claimed" && r.scheduled_day >= currentDay);

  const daysLeft = 90 - currentDay + 1;
  const endDateFormatted = new Date(endDate)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    })
    .toUpperCase();

  return (
    <>
      <CheckinBanner checkedInToday={checkedInToday} currentDay={currentDay} />

      <HeroContract
        scheduledCores={scheduledCores}
        subtasks={subtasks}
        completions={completions}
        currentLevel={currentLevel}
        coresComplete={coresComplete}
        onToggle={toggleSubtask}
        exercisePlan={exercisePlan}
      />

      {/* Optionals + Chain */}
      <div className="mt-4 grid grid-cols-[1.05fr_1fr] gap-3.5">
        <OptionalsPanel
          optionals={optionals}
          completions={completions}
          reasoningEntries={reasoningEntries}
          onMarkDone={markOptionalDone}
          onSkip={(optionalId, label) => skipModal.open({ optionalId, label })}
        />

        <ChainPanel
          windowDays={windowDays as ("q" | "m" | "t" | "f")[]}
          activeWindow={activeWindow}
          qualifyingDays={qualifyingDays}
          nextReward={nextReward}
          currentDay={currentDay}
        />
      </div>

      <StatsRow
        qualifyingDays={qualifyingDays}
        currentDay={currentDay}
        currentLevel={currentLevel}
        levelStreak={levelStreak}
        daysLeft={daysLeft}
        endDateFormatted={endDateFormatted}
      />

      {/* Skip Reason Modal */}
      {skipModal.isOpen && skipModal.data && (
        <SkipReasonModal
          optionalId={skipModal.data.optionalId}
          optionalLabel={skipModal.data.label}
          dailyLogId={dailyLogId}
          userId={userId}
          currentDay={currentDay}
          onClose={skipModal.close}
          onSubmit={() => {
            skipModal.close();
            startTransition(() => router.refresh());
          }}
        />
      )}
    </>
  );
}
