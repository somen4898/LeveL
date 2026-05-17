import type { ReactNode } from "react";

type Variant = "default" | "dark" | "bone";

interface CardProps {
  variant?: Variant;
  shadow?: "card" | "md" | "none";
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  default: "bg-card border border-hair",
  dark: "bg-ink text-bone border border-ink-3",
  bone: "bg-bone border border-hair-2",
};

const shadowClasses: Record<string, string> = {
  card: "shadow-[var(--shadow-card)]",
  md: "shadow-[var(--shadow-md)]",
  none: "",
};

export function Card({
  variant = "default",
  shadow = "none",
  className = "",
  children,
}: CardProps) {
  return (
    <div
      className={`rounded-[10px] ${variantClasses[variant]} ${shadowClasses[shadow]} ${className}`}
    >
      {children}
    </div>
  );
}
