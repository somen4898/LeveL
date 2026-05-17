"use client";

import type { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  width?: string;
  variant?: "default" | "dark";
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  width = "w-[520px]",
  variant = "default",
  children,
}: ModalProps) {
  if (!open) return null;

  const panelClass =
    variant === "dark"
      ? `${width} bg-ink text-bone rounded-[14px] shadow-[var(--shadow-heavy)] p-10`
      : `${width} bg-card rounded-[12px] shadow-[var(--shadow-heavy)] border border-hair p-9`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className={`absolute inset-0 backdrop-blur-sm ${
          variant === "dark" ? "bg-[rgba(22,19,17,0.65)]" : "bg-[rgba(22,19,17,0.55)]"
        }`}
        onClick={onClose}
      />
      <div className={`relative z-10 ${panelClass}`}>{children}</div>
    </div>
  );
}
