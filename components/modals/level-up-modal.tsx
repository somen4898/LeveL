"use client";

import { padTwo } from "@/lib/utils/format";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { TacticalLabel } from "@/components/ui/tactical-label";

interface Props {
  newLevel: number;
  effectKind: string;
  description: string;
  onClose: () => void;
}

export function LevelUpModal({ newLevel, effectKind, description, onClose }: Props) {
  return (
    <Modal open onClose={onClose} width="w-[520px]" variant="dark">
      <div className="text-center">
        <TacticalLabel className="text-ink-4">LEVEL UP</TacticalLabel>
        <div className="font-[var(--font-tactical)] text-[120px] font-semibold leading-none tracking-[-0.04em] mt-2 text-ember">
          {padTwo(newLevel)}
        </div>
        <div className="font-[var(--font-display)] text-[28px] italic mt-4 leading-[1.2]">
          {effectKind === "UNLOCK" ? "New optional unlocked." : "Target tightened."}
        </div>
        <p className="font-[var(--font-display)] italic text-[18px] text-ember-l mt-3 leading-[1.4]">
          {description}
        </p>
        <p className="text-[13px] text-ink-4 mt-6 leading-[1.5] max-w-[380px] mx-auto">
          Each level is a small adjustment. The system&apos;s power comes from the accumulated
          weight of all adjustments, not from any single one.
        </p>
        <Button variant="primary" size="lg" onClick={onClose} className="mt-8">
          Continue →
        </Button>
      </div>
    </Modal>
  );
}
