// View-model types used by components.
// These are the shapes that pages pass to client components as props.

import type { Goal } from "@/lib/domain/calculator";

// ── Today page ──

export interface CoreView {
  id: string;
  kind: string;
  schedule_days: number[];
}

export interface SubtaskView {
  id: string;
  core_id: string;
  label: string;
  measurement: string;
  target_numeric: number | null;
  unit: string | null;
  active_from_level: number;
  active_until_level: number | null;
}

export interface CompletionView {
  id: string;
  subtask_id: string | null;
  optional_id: string | null;
  completed: boolean;
}

export interface OptionalView {
  id: string;
  label: string;
  consecutive_skip_count: number;
  is_locked_in_today: boolean;
}

export interface ReasoningView {
  id: string;
  optional_id: string;
  reason_text: string;
}

export interface RewardView {
  id: string;
  scheduled_day: number;
  tier: string;
  name: string;
  status: string;
}

export { type Goal };

// ── Reward vault ──

export interface RewardDetail {
  id: string;
  scheduled_day: number;
  tier: string;
  name: string;
  price_amount: number | null;
  price_currency: string | null;
  status: string;
  claimed_at: string | null;
  motivation_note: string | null;
}

// ── Codex ──

export interface WeightEntry {
  id: string;
  day_index: number;
  checkin_date: string;
  weight_kg: number;
  notes: string | null;
}

export interface ReasonArchiveEntry {
  id: string;
  reason_text: string;
  tag: string | null;
  logged_at: string;
  optionals: { label: string } | null;
}

// ── Check-in ──

export interface PastCheckin {
  weight_kg: number;
  day_index: number;
  created_at: string;
}

// ── Quest log ──

export interface DayLogSummary {
  id: string;
  log_date: string;
  day_index: number;
  status: string;
  cores_complete_count: number;
  cores_required_count: number;
  closed_at: string | null;
}

// ── Levels ──

export interface LevelHistoryView {
  id: string;
  level_number: number;
  effect_kind: string;
  description: string;
}

// ── Exercise plan (shared between today + core-card) ──

export interface ExercisePlanView {
  strengthDays: number;
  cardioDays: number;
  minutesPerSession: number;
  stepsTarget: number;
  reasoning: string;
}
