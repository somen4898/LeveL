import { StatCard } from "@/components/ui/stat-card";
import { padTwo } from "@/lib/utils/format";

interface Props {
  qualifyingDays: number;
  currentDay: number;
  currentLevel: number;
  levelStreak: number;
  daysLeft: number;
  endDateFormatted: string;
}

export function StatsRow({
  qualifyingDays,
  currentDay,
  currentLevel,
  levelStreak,
  daysLeft,
  endDateFormatted,
}: Props) {
  return (
    <div className="mt-4 grid grid-cols-4 gap-3">
      <StatCard
        label="QUALIFYING DAYS"
        value={String(qualifyingDays)}
        sub={`OF ${currentDay} · ${currentDay > 0 ? Math.round((qualifyingDays / currentDay) * 100) : 0}%`}
        progress={{
          percent: currentDay > 0 ? (qualifyingDays / currentDay) * 100 : 0,
          color: "bg-ember",
        }}
      />
      <StatCard
        label="CURRENT WINDOW"
        value={`${qualifyingDays}/15`}
        sub={`NEED ${Math.max(0, 15 - qualifyingDays)} MORE`}
        progress={{ percent: Math.min(100, (qualifyingDays / 15) * 100), color: "bg-ink" }}
      />
      <StatCard
        label="LEVEL"
        value={padTwo(currentLevel)}
        sub={`${levelStreak} / 3 TO ${padTwo(currentLevel + 1)}`}
        progress={{ percent: (levelStreak / 3) * 100, color: "bg-moss" }}
      />
      <StatCard label="DAYS LEFT" value={String(daysLeft)} sub={`RUN ENDS ${endDateFormatted}`} />
    </div>
  );
}
