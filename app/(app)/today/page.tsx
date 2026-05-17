import { getAuthenticatedContext } from "@/lib/dal";
import { Topbar } from "@/components/shell/topbar";
import { TodayContent } from "@/components/today/today-content";
import { dayIndex } from "@/lib/utils/dates";
import { calculateExercisePlan } from "@/lib/domain/calculator";
import type { Core, Subtask, TaskCompletion, Optional, ReasoningEntry, Reward } from "@/types";

export default async function TodayPage() {
  const { supabase, userId, runId, run } = await getAuthenticatedContext();

  const now = new Date();
  const currentDay = dayIndex(new Date(run.start_date!), now);
  const dayOfWeek = now.getDay();

  // Fetch cores with subtasks
  const { data: cores } = await supabase.from("cores").select("*").eq("run_id", runId);
  const coresData = (cores ?? []) as Core[];
  const scheduledCores = coresData.filter((c) => c.schedule_days.includes(dayOfWeek));

  // Fetch subtasks for all cores
  const coreIds = coresData.map((c) => c.id);
  const { data: subtasks } = await supabase
    .from("subtasks")
    .select("*")
    .in("core_id", coreIds.length > 0 ? coreIds : ["none"]);

  // Auto-close any past days still marked in_progress
  const todayDate = now.toISOString().split("T")[0];
  const { data: staleLogs } = await supabase
    .from("daily_logs")
    .select("id, log_date")
    .eq("run_id", runId)
    .eq("status", "in_progress")
    .lt("log_date", todayDate);

  if (staleLogs && staleLogs.length > 0) {
    for (const stale of staleLogs) {
      await supabase
        .from("daily_logs")
        .update({
          status: "failed" as const,
          closed_at: new Date().toISOString(),
        })
        .eq("id", stale.id);
    }
  }

  // Fetch today's daily log
  let { data: dailyLog } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("run_id", runId)
    .eq("log_date", todayDate)
    .single();

  // Create if missing
  if (!dailyLog) {
    const { data: newLog } = await supabase
      .from("daily_logs")
      .insert({
        run_id: runId,
        user_id: userId,
        log_date: todayDate,
        day_index: Math.min(currentDay, 90),
        cores_required_count: scheduledCores.length,
      })
      .select("*")
      .single();
    dailyLog = newLog;
  }

  // Fetch task completions for today
  const { data: completions } = await supabase
    .from("task_completions")
    .select("*")
    .eq("daily_log_id", dailyLog?.id ?? "none");

  // Fetch optionals
  const { data: optionals } = await supabase.from("optionals").select("*").eq("run_id", runId);

  // Fetch reasoning entries for today
  const { data: reasoningEntries } = await supabase
    .from("reasoning_entries")
    .select("*")
    .eq("daily_log_id", dailyLog?.id ?? "none");

  // Fetch rewards
  const { data: rewards } = await supabase
    .from("rewards")
    .select("*")
    .eq("run_id", runId)
    .order("scheduled_day");

  // Compute qualifying days count
  const { data: qualifiedLogs } = await supabase
    .from("daily_logs")
    .select("id")
    .eq("run_id", runId)
    .eq("status", "qualified");

  const qualifyingDays = qualifiedLogs?.length ?? 0;

  // Compute exercise plan from run goal + fuel calorie target
  const goal = run.goal ?? "gain";
  const allSubtasks = (subtasks ?? []) as Subtask[];
  const fuelCore = coresData.find((c) => c.kind === "fuel");
  const kcalSubtask = fuelCore
    ? allSubtasks.find((s) => s.core_id === fuelCore.id && s.unit === "kcal")
    : null;
  const calorieTarget = kcalSubtask?.target_numeric ?? 2500;
  const exercisePlan = calculateExercisePlan(goal, calorieTarget);

  // Check if user already checked in today
  const { data: todayCheckin } = await supabase
    .from("weight_checkins")
    .select("id")
    .eq("run_id", runId)
    .eq("day_index", Math.min(currentDay, 90))
    .limit(1);
  const checkedInToday = (todayCheckin?.length ?? 0) > 0;

  const dayLabel = now
    .toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
    })
    .toUpperCase();

  return (
    <>
      <Topbar
        crumb={`TODAY · ${dayLabel}`}
        sub={`Day ${currentDay} / 90, Run 01`}
        status={
          dailyLog?.status === "qualified"
            ? "Qualified"
            : dailyLog?.status === "failed"
              ? "Failed"
              : "In progress"
        }
        statusKind={
          dailyLog?.status === "qualified"
            ? "moss"
            : dailyLog?.status === "failed"
              ? "ember"
              : "progress"
        }
      />
      <div className="flex-1 overflow-auto p-8 pb-12">
        <TodayContent
          cores={coresData}
          scheduledCores={scheduledCores}
          subtasks={allSubtasks}
          completions={(completions ?? []) as TaskCompletion[]}
          optionals={(optionals ?? []) as Optional[]}
          reasoningEntries={(reasoningEntries ?? []) as ReasoningEntry[]}
          rewards={(rewards ?? []) as Reward[]}
          dailyLogId={dailyLog?.id ?? ""}
          currentDay={currentDay}
          currentLevel={run.current_level}
          levelStreak={run.level_streak}
          qualifyingDays={qualifyingDays}
          endDate={run.end_date ?? ""}
          userId={userId}
          checkedInToday={checkedInToday}
          exercisePlan={exercisePlan}
        />
      </div>
    </>
  );
}
