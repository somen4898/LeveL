export {
  calculateBMR,
  calculateTDEE,
  calculateTargets,
  calculateExercisePlan,
  shouldUpdateExercise,
  type BiometricInput,
  type CalculatedTargets,
  type ExercisePlan,
  type Sex,
  type Goal,
  type ActivityLevel,
  type Rate,
} from "./calculator";

export {
  getRewardWindows,
  getWindowForDay,
  getCurrentRewardWindow,
  getActiveRewardWindow,
  computeRewardStatus,
  type RewardWindow,
  type RewardStatus,
  type RewardStatusInput,
} from "./chain";

export {
  computeWeightTrend,
  computeAdjustmentDecision,
  type WeightDataPoint,
  type WeightTrend,
  type AdjustmentInput,
  type AdjustmentDecision,
} from "./checkin";

export {
  evaluateDay,
  isSubtaskActiveAtLevel,
  type DayQualificationInput,
  type DayQualificationResult,
} from "./day";

export {
  shouldLevelUp,
  applyDayResultToLevelStreak,
  nextLevelNumber,
  getEffectKindForLevel,
  type EffectKind,
  type LevelCatalogueEntry,
} from "./level";

export {
  computeLockedInState,
  updateSkipCount,
  canSkipOptional,
  isReasonValid,
  MIN_REASON_LENGTH,
} from "./reasoning";

export { canClaim, type RewardClaimInput, type ClaimResult } from "./reward";
