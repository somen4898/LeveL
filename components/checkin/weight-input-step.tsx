"use client";

import type { RefObject } from "react";
import { uploadProgressPhoto } from "@/lib/actions/upload-photo";
import type { PastCheckin } from "@/types";

interface Props {
  currentDay: number;
  weight: string;
  setWeight: (v: string) => void;
  onSubmit: () => void;
  isPending: boolean;
  error: string | null;
  runId: string;
  photoStatus: "idle" | "uploading" | "done";
  setPhotoStatus: (v: "idle" | "uploading" | "done") => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  pastCheckins: PastCheckin[];
}

export function WeightInputStep({
  currentDay,
  weight,
  setWeight,
  onSubmit,
  isPending,
  error,
  runId,
  photoStatus,
  setPhotoStatus,
  fileInputRef,
  pastCheckins,
}: Props) {
  return (
    <div className="max-w-[520px] mx-auto">
      <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
        DAILY CHECK-IN · DAY {currentDay}
      </span>
      <h1 className="font-[var(--font-display)] text-[42px] leading-[1.05] tracking-[-0.018em] mt-3">
        Step on the scale.
      </h1>
      <p className="font-[var(--font-display)] italic text-[16px] text-ink-3 mt-2">
        One number. The system handles the rest.
      </p>

      {/* Weight input */}
      <div className="mt-8 relative">
        <input
          type="number"
          step="0.1"
          min="30"
          max="300"
          placeholder="0.0"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="w-full bg-bone border border-hair-2 rounded-[10px] px-6 py-5 font-[var(--font-tactical)] text-[48px] font-semibold tabular-nums text-ink text-center placeholder:text-ink-4 focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent"
        />
        <span className="absolute right-6 top-1/2 -translate-y-1/2 font-[var(--font-tactical)] text-[18px] text-ink-3">
          kg
        </span>
      </div>

      {/* Photo upload */}
      <div className="mt-4 bg-bone border border-hair-2 rounded-[10px] p-4 flex items-center gap-4">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-ink-3 flex-shrink-0"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
        <span className="font-[var(--font-tactical)] text-[11px] tracking-[0.10em] uppercase text-ink-3">
          Progress photo
        </span>
        <span className="font-[var(--font-tactical)] text-[10px] text-ink-4">optional</span>
        <div className="flex-1" />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setPhotoStatus("uploading");
            try {
              const fd = new FormData();
              fd.append("photo", file);
              fd.append("runId", runId);
              fd.append("dayIndex", String(currentDay));
              await uploadProgressPhoto(fd);
              setPhotoStatus("done");
            } catch {
              setPhotoStatus("idle");
            }
            e.target.value = "";
          }}
        />
        <button
          type="button"
          disabled={photoStatus === "uploading"}
          onClick={() => fileInputRef.current?.click()}
          className="font-[var(--font-tactical)] text-[10px] tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-[6px] border border-hair bg-card text-ink-3 hover:text-ink transition-colors disabled:opacity-50"
        >
          {photoStatus === "uploading"
            ? "Uploading..."
            : photoStatus === "done"
              ? "Uploaded"
              : "Upload"}
        </button>
      </div>

      {error && <p className="text-ember-d text-[13px] mt-2 font-medium">{error}</p>}

      <button
        onClick={onSubmit}
        disabled={isPending || !weight}
        className="mt-6 w-full h-12 bg-ember text-white rounded-[8px] font-[var(--font-ui)] text-[14px] font-semibold hover:bg-ember-d transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Recording..." : "Record weight \u2192"}
      </button>

      {/* Past weigh-ins */}
      {pastCheckins.length > 0 && (
        <div className="mt-8">
          <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
            RECENT WEIGH-INS
          </span>
          <div className="mt-3 space-y-0">
            {[...pastCheckins]
              .reverse()
              .slice(0, 8)
              .map((c, i, arr) => {
                const prev = i < arr.length - 1 ? arr[i + 1] : null;
                const change = prev ? c.weight_kg - prev.weight_kg : 0;
                return (
                  <div
                    key={c.day_index}
                    className="flex items-center justify-between py-2.5 border-b border-hair-2 last:border-b-0"
                  >
                    <span className="font-[var(--font-tactical)] text-[11px] text-ink-3 tracking-[0.04em]">
                      DAY {c.day_index}
                    </span>
                    <span className="font-[var(--font-tactical)] text-[13px] font-semibold tabular-nums">
                      {c.weight_kg.toFixed(1)} kg
                    </span>
                    <span
                      className={`font-[var(--font-tactical)] text-[11px] tabular-nums w-16 text-right ${
                        change > 0 ? "text-ember-d" : change < 0 ? "text-moss" : "text-ink-4"
                      }`}
                    >
                      {change === 0 ? "\u2014" : `${change > 0 ? "+" : ""}${change.toFixed(1)}`}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
