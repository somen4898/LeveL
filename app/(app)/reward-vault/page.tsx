import { getAuthenticatedContext } from "@/lib/dal";
import { Topbar } from "@/components/shell/topbar";
import { RewardVaultContent } from "@/components/reward-vault/reward-vault-content";
import type { Reward, DailyLog } from "@/types";

export default async function RewardVaultPage() {
  const { supabase, userId, runId, run } = await getAuthenticatedContext();

  const now = new Date();
  const currentDay =
    Math.floor((now.getTime() - new Date(run.start_date!).getTime()) / (1000 * 60 * 60 * 24)) + 1;

  const { data: rewards } = await supabase
    .from("rewards")
    .select("*")
    .eq("run_id", runId)
    .order("scheduled_day");

  const rewardsData = (rewards ?? []) as Reward[];

  // Count qualifying days in each window
  const { data: qualifiedLogs } = await supabase
    .from("daily_logs")
    .select("day_index")
    .eq("run_id", runId)
    .eq("status", "qualified");

  const qualifiedDays = ((qualifiedLogs ?? []) as DailyLog[]).map((l) => l.day_index);

  // counts available via rewardsData.filter if needed in UI

  return (
    <>
      <Topbar
        crumb="REWARD CALENDAR · RUN 01"
        sub="Six rewards. Locked at sign. No downgrades."
        status={`Day ${currentDay} / 90`}
        statusKind="ember"
      />
      <div className="flex-1 overflow-auto p-8 pb-12">
        <RewardVaultContent
          rewards={rewardsData}
          currentDay={currentDay}
          qualifiedDays={qualifiedDays}
          runId={runId}
          userId={userId}
        />
      </div>
    </>
  );
}
