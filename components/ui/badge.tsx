import type { ReactNode } from "react";

type Variant = "ember" | "moss" | "outline" | "dark";

interface BadgeProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  ember: "bg-ember text-white",
  moss: "bg-moss text-white",
  outline: "bg-card text-ink-2 border border-hair",
  dark: "bg-ink text-bone",
};

export function Badge({ variant = "outline", className = "", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-[5px] font-[var(--font-tactical)] text-[10px] tracking-[0.12em] uppercase font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
