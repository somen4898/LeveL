import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ember text-white border border-ember hover:bg-ember-d shadow-[0_1px_0_#a04e1f,0_4px_12px_rgba(196,98,45,0.25)]",
  secondary: "bg-card text-ink-2 border border-hair hover:bg-paper",
  ghost: "text-ink-3 hover:text-ink",
  danger: "bg-rust text-white border border-rust hover:opacity-90",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-[11px] rounded-[6px]",
  md: "px-[18px] py-[11px] text-[13px] rounded-[7px]",
  lg: "px-6 py-3 text-[14px] rounded-[8px]",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`font-medium cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {loading ? "..." : children}
    </button>
  );
}
