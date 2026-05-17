// Single source of truth for magic numbers and domain constants.

/** Fixed reward milestone days within a 90-day run. */
export const REWARD_DAYS = [15, 30, 45, 60, 75, 90] as const;

/** Total number of days in a single run. */
export const RUN_LENGTH = 90;

/** Consecutive qualified days required to trigger a level-up. */
export const LEVELS_TO_ADVANCE = 3;

/** Qualifying days needed within a reward window to claim. */
export const QUALIFYING_DAYS_FOR_REWARD = 15;

/** Default calorie target when no check-in data is available. */
export const DEFAULT_CALORIES = 2000;

/** Default protein target (grams) when no check-in data is available. */
export const DEFAULT_PROTEIN = 150;

/** Consecutive skips before an optional becomes locked-in. */
export const SKIP_LOCKOUT_THRESHOLD = 3;
