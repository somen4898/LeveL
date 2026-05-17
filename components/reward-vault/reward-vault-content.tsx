"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ClaimRewardModal } from "@/components/modals/claim-reward-modal";
import { NinetyDayRail } from "@/components/reward-vault/ninety-day-rail";
import { RewardCard } from "@/components/reward-vault/reward-card";
import { Card } from "@/components/ui/card";
import type { RewardDetail, RewardUpdate } from "@/types";

interface Props {
  rewards: RewardDetail[];
  currentDay: number;
  qualifiedDays: number[];
  runId: string;
  userId: string;
}

export function RewardVaultContent({ rewards, currentDay, qualifiedDays }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [claimModal, setClaimModal] = useState<RewardDetail | null>(null);

  async function handleClaim(rewardId: string) {
    const supabase = createClient();
    await supabase
      .from("rewards")
      .update({ status: "claimed", claimed_at: new Date().toISOString() } as RewardUpdate)
      .eq("id", rewardId);
    setClaimModal(null);
    startTransition(() => router.refresh());
  }

  return (
    <>
      <NinetyDayRail rewards={rewards} currentDay={currentDay} qualifiedDays={qualifiedDays} />

      {/* Reward cards */}
      <div className="mt-5 grid grid-cols-3 gap-3.5">
        {rewards.map((r) => (
          <RewardCard
            key={r.id}
            reward={r}
            currentDay={currentDay}
            qualifiedDays={qualifiedDays}
            onClaim={(reward) => setClaimModal(reward)}
          />
        ))}
      </div>

      {/* Contract reminder */}
      <Card variant="bone" className="mt-5 p-[18px_24px]">
        <div className="flex items-center gap-3.5">
          <span className="font-[var(--font-display)] text-[24px] italic text-ink-3">&ldquo;</span>
          <p className="font-[var(--font-display)] italic text-[17px] text-ink-2 leading-[1.4] flex-1">
            Rewards were chosen on Day 0 and locked at sign. They cannot be downgraded, swapped, or
            re-priced before Day 90.
          </p>
          <span className="font-[var(--font-tactical)] text-[10px] text-ink-3 tracking-[0.04em] self-end">
            SIGNED · LOCKED
          </span>
        </div>
      </Card>

      {claimModal && (
        <ClaimRewardModal
          reward={claimModal}
          onClose={() => setClaimModal(null)}
          onClaim={() => handleClaim(claimModal.id)}
        />
      )}
    </>
  );
}
