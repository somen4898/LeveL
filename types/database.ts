// Convenience type aliases derived from the auto-generated Supabase types.
// Use these instead of inline type assertions on query results.

import type { Database } from "@/lib/supabase/types";

// ── Row types (what you get back from .select("*")) ──

type Tables = Database["public"]["Tables"];

export type Profile = Tables["profiles"]["Row"];
export type Run = Tables["runs"]["Row"];
export type Core = Tables["cores"]["Row"];
export type Subtask = Tables["subtasks"]["Row"];
export type Optional = Tables["optionals"]["Row"];
export type Reward = Tables["rewards"]["Row"];
export type DailyLog = Tables["daily_logs"]["Row"];
export type TaskCompletion = Tables["task_completions"]["Row"];
export type ReasoningEntry = Tables["reasoning_entries"]["Row"];
export type LevelCatalogueEntry = Tables["level_catalogue"]["Row"];
export type LevelHistoryEntry = Tables["level_history"]["Row"];
export type WeightCheckin = Tables["weight_checkins"]["Row"];
export type ProgressPhoto = Tables["progress_photos"]["Row"];

// ── Insert types (what you pass to .insert()) ──

export type ProfileInsert = Tables["profiles"]["Insert"];
export type RunInsert = Tables["runs"]["Insert"];
export type CoreInsert = Tables["cores"]["Insert"];
export type SubtaskInsert = Tables["subtasks"]["Insert"];
export type OptionalInsert = Tables["optionals"]["Insert"];
export type RewardInsert = Tables["rewards"]["Insert"];
export type DailyLogInsert = Tables["daily_logs"]["Insert"];
export type TaskCompletionInsert = Tables["task_completions"]["Insert"];
export type ReasoningEntryInsert = Tables["reasoning_entries"]["Insert"];
export type LevelCatalogueInsert = Tables["level_catalogue"]["Insert"];
export type LevelHistoryInsert = Tables["level_history"]["Insert"];
export type WeightCheckinInsert = Tables["weight_checkins"]["Insert"];
export type ProgressPhotoInsert = Tables["progress_photos"]["Insert"];

// ── Update types (what you pass to .update()) ──

export type ProfileUpdate = Tables["profiles"]["Update"];
export type RunUpdate = Tables["runs"]["Update"];
export type CoreUpdate = Tables["cores"]["Update"];
export type SubtaskUpdate = Tables["subtasks"]["Update"];
export type OptionalUpdate = Tables["optionals"]["Update"];
export type RewardUpdate = Tables["rewards"]["Update"];
export type DailyLogUpdate = Tables["daily_logs"]["Update"];
export type TaskCompletionUpdate = Tables["task_completions"]["Update"];
export type ReasoningEntryUpdate = Tables["reasoning_entries"]["Update"];
export type WeightCheckinUpdate = Tables["weight_checkins"]["Update"];

// ── Utility: extract a Row type by table name ──

export type Row<T extends keyof Tables> = Tables[T]["Row"];
export type Insert<T extends keyof Tables> = Tables[T]["Insert"];
export type Update<T extends keyof Tables> = Tables[T]["Update"];
