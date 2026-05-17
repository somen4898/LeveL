import { z } from "zod";
import { REWARD_DAYS } from "@/lib/constants";

export const ClaimRewardSchema = z.object({
  rewardId: z.string().uuid(),
  runId: z.string().uuid(),
});

export type ClaimRewardInput = z.infer<typeof ClaimRewardSchema>;

export const RewardInputSchema = z.object({
  scheduledDay: z.number().refine((d) => (REWARD_DAYS as readonly number[]).includes(d)),
  tier: z.enum(["small", "big"]),
  name: z.string().min(1),
  priceAmount: z.number().positive().optional(),
  priceCurrency: z.string().default("INR"),
  imageUrl: z.string().url().optional(),
  motivationNote: z.string().optional(),
});

export type RewardInput = z.infer<typeof RewardInputSchema>;
