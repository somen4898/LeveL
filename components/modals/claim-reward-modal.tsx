"use client";

import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { TacticalLabel } from "@/components/ui/tactical-label";

interface Props {
  reward: { name: string; tier: string; scheduled_day: number; price_amount: number | null };
  onClose: () => void;
  onClaim: () => void;
}

export function ClaimRewardModal({ reward, onClose, onClaim }: Props) {
  return (
    <Modal open onClose={onClose} width="w-[440px]">
      <div className="text-center">
        <TacticalLabel>CLAIM REWARD · DAY {reward.scheduled_day}</TacticalLabel>
        <h2 className="font-[var(--font-display)] text-[32px] italic leading-[1.1] mt-4">
          {reward.name}
        </h2>
        {reward.price_amount && (
          <p className="font-[var(--font-tactical)] text-[16px] text-ink-2 mt-2 tabular-nums">
            ₹{reward.price_amount.toLocaleString()}
          </p>
        )}
        <p className="text-[13px] text-ink-2 leading-[1.5] mt-4">
          This action is <strong className="text-ink">irreversible</strong>. Once claimed, the
          reward is recorded permanently.
        </p>
        <div className="flex gap-3 mt-6 justify-center">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onClaim}>
            Claim →
          </Button>
        </div>
      </div>
    </Modal>
  );
}
