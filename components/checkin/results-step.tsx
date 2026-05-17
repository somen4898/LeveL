"use client";

import type { WeightTrend, AdjustmentDecision } from "@/lib/domain/checkin";

interface Props {
  currentDay: number;
  trend: WeightTrend;
  decision: AdjustmentDecision;
  aiAnalysis: { reasoning: string; encouragement: string } | null;
  editCalories: number | null;
  setEditCalories: (v: number | null) => void;
  isEditing: boolean;
  setIsEditing: (v: boolean) => void;
  isPending: boolean;
  error: string | null;
  onAccept: () => void;
  onSkip: () => void;
}

export function ResultsStep({
  currentDay,
  trend,
  decision,
  aiAnalysis,
  editCalories,
  setEditCalories,
  isEditing,
  setIsEditing,
  isPending,
  error,
  onAccept,
  onSkip,
}: Props) {
  const noChange = !decision.shouldAdjust;

  return (
    <div className="max-w-[520px] mx-auto">
      <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
        DAY {currentDay} · RESULTS
      </span>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-[var(--font-tactical)] text-[42px] font-semibold tabular-nums">
          {trend.currentWeight.toFixed(1)}
        </span>
        <span className="font-[var(--font-tactical)] text-[16px] text-ink-3">kg</span>
        <span
          className={`font-[var(--font-tactical)] text-[14px] font-medium tabular-nums ml-2 ${
            trend.changeKg > 0 ? "text-ember-d" : trend.changeKg < 0 ? "text-moss" : "text-ink-4"
          }`}
        >
          {trend.changeKg === 0
            ? "no change"
            : `${trend.changeKg > 0 ? "+" : ""}${trend.changeKg.toFixed(1)} kg`}
        </span>
      </div>

      {/* Decision card */}
      {noChange ? (
        <div className="mt-6 bg-[#eef3ef] border border-[#c3d4c5] rounded-[10px] p-6">
          <h2 className="font-[var(--font-display)] text-[28px] leading-[1.1] text-moss">
            On track. No change.
          </h2>
          <p className="font-[var(--font-display)] italic text-[14px] text-ink-3 mt-2">
            {decision.reasoning}
          </p>
          <a
            href="/today"
            className="mt-5 inline-flex items-center justify-center h-11 px-6 bg-moss text-white rounded-[8px] font-[var(--font-ui)] text-[13px] font-semibold hover:opacity-90 transition-colors no-underline"
          >
            Continue &rarr;
          </a>
        </div>
      ) : (
        <div className="mt-6 bg-ink rounded-[10px] p-6 text-bone">
          <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-4">
            SUGGESTED ADJUSTMENT
          </span>

          <div className="mt-4 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <span className="font-[var(--font-tactical)] text-[10px] text-ember-l tracking-[0.04em]">
                NEW TARGET
              </span>
              {isEditing ? (
                <input
                  type="number"
                  value={editCalories ?? decision.suggestedCalories}
                  onChange={(e) => setEditCalories(parseInt(e.target.value) || 0)}
                  className="w-40 bg-ink-2 border border-ink-3 rounded-[6px] px-3 py-1 font-[var(--font-tactical)] text-[42px] font-semibold tabular-nums text-bone text-center mt-1 focus:outline-none focus:ring-2 focus:ring-ember"
                />
              ) : (
                <span className="font-[var(--font-tactical)] text-[42px] font-semibold tabular-nums text-ember-l mt-1">
                  {editCalories ?? decision.suggestedCalories}
                </span>
              )}
              <span className="font-[var(--font-tactical)] text-[10px] text-ink-4 mt-0.5">
                kcal / day
              </span>
            </div>
          </div>

          <p className="font-[var(--font-display)] italic text-[14px] text-[#c5bfb5] mt-4 leading-relaxed">
            {decision.reasoning}
          </p>

          {error && <p className="text-ember-l text-[13px] mt-2 font-medium">{error}</p>}

          <div className="mt-6 flex gap-3">
            <button
              onClick={onAccept}
              disabled={isPending}
              className="flex-1 h-11 bg-ember text-white rounded-[8px] font-[var(--font-ui)] text-[13px] font-semibold hover:bg-ember-d transition-colors disabled:opacity-50"
            >
              {isPending ? "Applying..." : "Accept"}
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="h-11 px-5 bg-ink-2 text-bone border border-ink-3 rounded-[8px] font-[var(--font-ui)] text-[13px] font-semibold hover:bg-ink-3 transition-colors"
            >
              {isEditing ? "Done" : "Edit"}
            </button>
            <button
              onClick={onSkip}
              className="h-11 px-5 text-ink-4 rounded-[8px] font-[var(--font-ui)] text-[13px] font-medium hover:text-bone transition-colors"
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {/* AI Analysis card */}
      {aiAnalysis && (
        <div className="mt-4 bg-bone border border-hair rounded-[10px] p-5">
          <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
            AI ANALYSIS
          </span>
          <p className="font-[var(--font-ui)] text-[13px] text-ink-2 mt-2 leading-[1.6]">
            {aiAnalysis.reasoning}
          </p>
          <p className="font-[var(--font-ui)] text-[13px] text-ink-3 mt-3 italic">
            {aiAnalysis.encouragement}
          </p>
        </div>
      )}
    </div>
  );
}
