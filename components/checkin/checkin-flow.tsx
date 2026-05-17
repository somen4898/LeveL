"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitWeighIn, confirmAdjustment } from "@/lib/actions/submit-checkin";
import type { WeightTrend, AdjustmentDecision } from "@/lib/domain/checkin";
import type { PastCheckin } from "@/types";
import { WeightInputStep } from "./weight-input-step";
import { ResultsStep } from "./results-step";
import { ConfirmedStep } from "./confirmed-step";

interface Props {
  runId: string;
  userId: string;
  currentDay: number;
  pastCheckins: PastCheckin[];
  currentLevel: number;
  alreadyCheckedIn: boolean;
}

type Step = "input" | "results" | "confirmed";

export function CheckinFlow({ runId, currentDay, pastCheckins, alreadyCheckedIn }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [step, setStep] = useState<Step>("input");
  const [weight, setWeight] = useState("");
  const [trend, setTrend] = useState<WeightTrend | null>(null);
  const [decision, setDecision] = useState<AdjustmentDecision | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{ reasoning: string; encouragement: string } | null>(
    null
  );
  const [editCalories, setEditCalories] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newLevel, setNewLevel] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [photoStatus, setPhotoStatus] = useState<"idle" | "uploading" | "done">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Already checked in today — show read-only summary
  if (alreadyCheckedIn) {
    const todayCheckin = pastCheckins.find((c) => c.day_index === currentDay);

    return (
      <div className="max-w-[520px] mx-auto">
        <div className="bg-card border border-hair rounded-[10px] p-8 shadow-[var(--shadow-md)]">
          <span className="font-[var(--font-tactical)] text-[10px] tracking-[0.18em] uppercase text-ink-3">
            DAY {currentDay} · COMPLETED
          </span>
          <h2 className="font-[var(--font-display)] text-[32px] leading-[1.1] mt-3">
            Check-in recorded.
          </h2>
          {todayCheckin && (
            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-[var(--font-tactical)] text-[38px] font-semibold tabular-nums">
                {todayCheckin.weight_kg.toFixed(1)}
              </span>
              <span className="font-[var(--font-tactical)] text-[14px] text-ink-3">kg</span>
            </div>
          )}
          <p className="text-[14px] text-ink-3 mt-4 font-[var(--font-display)] italic">
            Come back tomorrow for your next check-in.
          </p>
          <a
            href="/today"
            className="mt-6 inline-flex items-center justify-center h-11 px-6 bg-ink text-bone rounded-[8px] font-[var(--font-ui)] text-[13px] font-semibold hover:bg-ink-2 transition-colors no-underline"
          >
            Back to today &rarr;
          </a>
        </div>
      </div>
    );
  }

  async function handleSubmitWeight() {
    const kg = parseFloat(weight);
    if (isNaN(kg) || kg <= 0) {
      setError("Enter a valid weight.");
      return;
    }
    setError(null);
    try {
      const result = await submitWeighIn({
        runId,
        weightKg: kg,
        dayIndex: currentDay,
      });
      setTrend(result.trend);
      setDecision(result.decision);
      setAiAnalysis(result.aiAnalysis ?? null);
      setEditCalories(result.decision.suggestedCalories);
      setStep("results");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  async function handleAccept() {
    if (!decision) return;
    const calories = isEditing && editCalories ? editCalories : decision.suggestedCalories;
    try {
      const result = await confirmAdjustment({
        runId,
        newCalorieTarget: calories,
        reasoning: decision.reasoning,
        rule: decision.rule,
      });
      setNewLevel(result.newLevel);
      setStep("confirmed");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  function handleSkip() {
    startTransition(() => {
      router.push("/today");
    });
  }

  // ─── Step 1: Weight Input + Photo ───
  if (step === "input") {
    return (
      <WeightInputStep
        currentDay={currentDay}
        weight={weight}
        setWeight={setWeight}
        onSubmit={handleSubmitWeight}
        isPending={isPending}
        error={error}
        runId={runId}
        photoStatus={photoStatus}
        setPhotoStatus={setPhotoStatus}
        fileInputRef={fileInputRef}
        pastCheckins={pastCheckins}
      />
    );
  }

  // ─── Step 2: Results ───
  if (step === "results" && trend && decision) {
    return (
      <ResultsStep
        currentDay={currentDay}
        trend={trend}
        decision={decision}
        aiAnalysis={aiAnalysis}
        editCalories={editCalories}
        setEditCalories={setEditCalories}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        isPending={isPending}
        error={error}
        onAccept={handleAccept}
        onSkip={handleSkip}
      />
    );
  }

  // ─── Step 3: Confirmed ───
  if (step === "confirmed" && newLevel !== null) {
    return (
      <ConfirmedStep
        newLevel={newLevel}
        reasoning={decision?.reasoning ?? "Calories adjusted. New level unlocked."}
        onContinue={() => router.push("/today")}
      />
    );
  }

  return null;
}
