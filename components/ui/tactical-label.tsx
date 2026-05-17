import type { ReactNode } from "react";

interface TacticalLabelProps {
  className?: string;
  children: ReactNode;
}

export function TacticalLabel({ className = "", children }: TacticalLabelProps) {
  return (
    <span
      className={`font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3 ${className}`}
    >
      {children}
    </span>
  );
}
