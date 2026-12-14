"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Chip, Field, FlowHeader } from "@/components/ui/form";
import { reminderLanguages } from "@/lib/mock";

/** 09 · Onboarding 1/2: add parent */
export default function AddParentPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<string>("Yorùbá");
  const [name, setName] = useState("Mama");

  return (
    <main className="flex flex-1 flex-col gap-[18px] px-5 pt-5 pb-8">
      <FlowHeader step={1} total={2} backHref="/" />

      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1">Who are you caring for?</h1>
        <p className="text-body text-muted">We use this to send reminders at the right time in their language.</p>
      </div>

      <form
        className="flex flex-1 flex-col gap-[18px]"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: save to Supabase `parents`. For now, go to the next step.
          router.push("/onboarding/reminders");
        }}
      >
        <button type="button" className="flex items-center gap-3.5 text-left">
          <Avatar initials={name.trim().slice(0, 2).toUpperCase() || "+"} tone="neutral" size={64} label="Add a photo" />
          <span>
            <span className="block text-body-strong text-primary">Add a photo</span>
            <span className="block text-caption text-muted">Helps helpers recognise who the card is for</span>
          </span>
        </button>

        <Field label="What does the family call them?" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mama, Baba, Grandma" required />
        <div className="flex gap-2.5">
          <Field label="Age" inputMode="numeric" defaultValue="74" className="w-24 shrink-0" />
          <Field label="City" defaultValue="Ibadan, Nigeria" className="flex-1" />
        </div>
        <Field label="Their phone (WhatsApp or SMS)" type="tel" defaultValue="+234 803 000 0000" />

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small text-ink">Reminder language</legend>
          <div role="radiogroup" aria-label="Reminder language" className="flex flex-wrap gap-2">
            {reminderLanguages.map((l) => (
              <Chip key={l} selected={language === l} onClick={() => setLanguage(l)}>
                {l}
              </Chip>
            ))}
          </div>
        </fieldset>

        <Button type="submit" block className="mt-auto">
          Continue
        </Button>
      </form>
    </main>
  );
}
