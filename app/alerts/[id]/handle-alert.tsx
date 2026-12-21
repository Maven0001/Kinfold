"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Chip, SectionLabel } from "@/components/ui/form";

const outcomes = ["She did it late", "She skipped it", "Couldn’t reach her"] as const;

/** "Mark as handled" so the whole family sees it's sorted. */
export function HandleAlert() {
  const [outcome, setOutcome] = useState<(typeof outcomes)[number] | null>(null);

  if (outcome) {
    return (
      <div role="status" className="flex items-center gap-3 rounded-[18px] bg-success-tint p-3.5">
        <CircleCheck className="size-5 shrink-0 text-success" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-body-strong">Marked as handled</p>
          <p className="text-caption text-muted">“{outcome}” · the family has been told</p>
        </div>
        <Link href="/today" className="text-small text-primary">
          Done
        </Link>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-2.5">
      <SectionLabel>Mark as handled</SectionLabel>
      <div role="radiogroup" aria-label="Outcome" className="flex flex-wrap gap-2">
        {outcomes.map((o) => (
          // Phase 2: update the alert row and post to the activity feed.
          <Chip key={o} selected={false} onClick={() => setOutcome(o)}>
            {o}
          </Chip>
        ))}
      </div>
      <p className="text-caption text-muted">Handled alerts move to Activity, so everyone knows it’s sorted.</p>
    </section>
  );
}
