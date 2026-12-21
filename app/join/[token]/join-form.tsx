"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip, Field, SectionLabel } from "@/components/ui/form";

const relations = ["Daughter", "Son", "Grandchild", "Other"] as const;
const perks = ["See Mama’s daily check-ins and alerts", "Share costs fairly with the family", "Get called first if she misses medicine"];

export function JoinForm({ defaultName, expiresInDays }: { defaultName: string; expiresInDays: number }) {
  const router = useRouter();
  const [relation, setRelation] = useState<(typeof relations)[number]>("Daughter");

  return (
    <form
      className="flex flex-1 flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        // Phase 2: sign in (magic link), then accept the invite and add a `members` row.
        router.push("/today");
      }}
    >
      <section className="flex flex-col gap-2.5">
        <SectionLabel>You’ll be able to</SectionLabel>
        <ul className="flex flex-col gap-2.5">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-body">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success-tint text-success">
                <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </section>

      <Field label="Your name" defaultValue={defaultName} required autoComplete="name" />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-small">How are you related?</legend>
        <div role="radiogroup" aria-label="Relationship" className="flex flex-wrap gap-2">
          {relations.map((r) => (
            <Chip key={r} selected={relation === r} onClick={() => setRelation(r)}>
              {r}
            </Chip>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <Field label="Where do you live?" defaultValue="Ibadan, Nigeria" />
        <p className="text-caption text-muted">Family nearby get urgent alerts first.</p>
      </div>

      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        <Button type="submit" block>
          Join Mama’s family
        </Button>
        <p className="text-center text-caption text-muted">
          Invite expires in {expiresInDays} days · Not you? Ignore this link.
        </p>
      </div>
    </form>
  );
}
