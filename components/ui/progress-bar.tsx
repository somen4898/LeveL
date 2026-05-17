interface ProgressBarProps {
  percent: number;
  color?: string;
  className?: string;
}

export function ProgressBar({ percent, color = "bg-ember", className = "" }: ProgressBarProps) {
  return (
    <div className={`h-1.5 bg-hair-2 rounded-full relative overflow-hidden ${className}`}>
      <span
        className={`absolute left-0 top-0 bottom-0 rounded-full ${color}`}
        style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
      />
    </div>
  );
}
