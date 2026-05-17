import { getAuthenticatedContext } from "@/lib/dal";
import { Topbar } from "@/components/shell/topbar";
import { CheckinFlow } from "@/components/checkin/checkin-flow";
import { dayIndex } from "@/lib/utils/dates";
import type { PastCheckin } from "@/types";

export default async function CheckInPage() {
  const { supabase, userId, runId, run } = await getAuthenticatedContext();

  const now = new Date();
  const currentDay = dayIndex(new Date(run.start_date!), now);

  // Fetch past weight checkins
  const { data: checkins } = await supabase
    .from("weight_checkins")
    .select("weight_kg, day_index, created_at")
    .eq("run_id", runId)
    .order("day_index", { ascending: true });

  const pastCheckins = (checkins ?? []) as PastCheckin[];

  // Check if already checked in today
  const alreadyCheckedIn = pastCheckins.some((c) => c.day_index === currentDay);

  return (
    <>
      <Topbar
        crumb={`DAILY CHECK-IN · DAY ${currentDay}`}
        status={alreadyCheckedIn ? "Completed" : "Due"}
        statusKind={alreadyCheckedIn ? "moss" : "ember"}
      />
      <div className="flex-1 overflow-auto p-8 pb-12">
        <CheckinFlow
          runId={runId}
          userId={userId}
          currentDay={currentDay}
          pastCheckins={pastCheckins}
          currentLevel={run.current_level}
          alreadyCheckedIn={alreadyCheckedIn}
        />
      </div>
    </>
  );
}
