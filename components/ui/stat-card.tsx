import { ProgressBar } from "./progress-bar";

interface StatCardProps {
  label: string;
  value: string;
  sub: string;
  progress?: {
    percent: number;
    color: string;
  };
}

export function StatCard({ label, value, sub, progress }: StatCardProps) {
  return (
    <div className="bg-bone border border-hair-2 rounded-[10px] p-5">
      <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em]">
        {label}
      </span>
      <div className="font-[var(--font-tactical)] text-[32px] font-semibold mt-1.5 tracking-[-0.02em] tabular-nums">
        {value}
      </div>
      <div className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em] mt-1">
        {sub}
      </div>
      {progress && (
        <ProgressBar percent={progress.percent} color={progress.color} className="mt-3.5" />
      )}
    </div>
  );
}
