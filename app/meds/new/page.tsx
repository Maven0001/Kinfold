"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Camera, Check, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, DashedAction, Field, Segmented, Switch, TitleBar } from "@/components/ui/form";
import { parent } from "@/lib/mock";
import { formatLocalTime } from "@/lib/time";

type Food = "before" | "with" | "after" | "any";

/** 17 · Add / edit a medicine */
export default function AddMedicinePage() {
  const router = useRouter();
  const photoInput = useRef<HTMLInputElement>(null);
  const [times, setTimes] = useState<string[]>(["08:00", "13:00"]);
  const [addingTime, setAddingTime] = useState(false);
  const [food, setFood] = useState<Food>("with");
  const [pills, setPills] = useState(56);
  const [refill, setRefill] = useState(true);
  const [photo, setPhoto] = useState<string | null>(null);

  const daysLeft = times.length ? Math.floor(pills / times.length) : 0;

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Add medicine" backHref="/meds" close />

      <form
        className="flex flex-1 flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: insert into `medications` and create the reminder schedule.
          router.push("/meds");
        }}
      >
        <div className="flex flex-col gap-1.5">
          <Field label="Medicine name" defaultValue="Metformin" required />
          <p className="text-caption text-muted">Tip: add a photo of the pack below so helpers pick the right one.</p>
        </div>

        <div className="flex gap-2.5">
          <Field label="Strength" defaultValue="500 mg" className="flex-1" />
          <Field label="Each dose" defaultValue="1 tablet" className="flex-1" />
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small">When does she take it?</legend>
          <div className="flex flex-wrap gap-2">
            {times.map((t) => (
              <Chip key={t} multi selected onClick={() => setTimes(times.filter((x) => x !== t))} aria-label={`${formatLocalTime(t)}, tap to remove`}>
                {formatLocalTime(t)}
              </Chip>
            ))}
            {addingTime ? (
              <input
                type="time"
                autoFocus
                aria-label="New reminder time"
                onBlur={() => setAddingTime(false)}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v && !times.includes(v)) setTimes([...times, v].sort());
                }}
                className="rounded-full border-[1.5px] border-primary bg-surface px-3.5 py-[7px] text-small focus:outline-none"
              />
            ) : (
              <button
                type="button"
                onClick={() => setAddingTime(true)}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-dashed border-line px-3.5 py-2 text-small text-primary"
              >
                <Plus className="size-3.5" strokeWidth={2.5} aria-hidden /> Add time
              </button>
            )}
          </div>
          <p className="text-caption text-muted">
            Times are {parent.displayName.split(" ")[0]}’s time in {parent.city} (WAT). You’re in London, 1 hour behind.
          </p>
        </fieldset>

        <div className="flex flex-col gap-2">
          <span className="text-small">With food?</span>
          <Segmented
            label="With food"
            value={food}
            onChange={setFood}
            options={[
              { value: "before", label: "Before" },
              { value: "with", label: "With food" },
              { value: "after", label: "After" },
              { value: "any", label: "Any time" },
            ]}
          />
        </div>

        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-body-strong">Pills left</p>
              <p className="text-caption text-muted">
                {times.length ? `Lasts about ${daysLeft} days at ${times.length} a day` : "Add a time to see how long they last"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="One fewer pill"
                onClick={() => setPills((p) => Math.max(0, p - 1))}
                className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface"
              >
                <Minus className="size-4" aria-hidden />
              </button>
              <span className="w-8 text-center text-h2" aria-live="polite">
                {pills}
              </span>
              <button
                type="button"
                aria-label="One more pill"
                onClick={() => setPills((p) => p + 1)}
                className="inline-flex size-8 items-center justify-center rounded-full bg-primary-tint text-primary"
              >
                <Plus className="size-4" aria-hidden />
              </button>
            </div>
          </div>
          <hr className="border-line" />
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-body-strong">Remind us to refill</p>
              <p className="text-caption text-muted">When 7 days are left</p>
            </div>
            <Switch checked={refill} onChange={setRefill} label="Refill reminder" />
          </div>
        </Card>

        {photo ? (
          <p className="flex items-center gap-2 rounded-2xl bg-success-tint p-3.5 text-small text-success">
            <Check className="size-[18px]" aria-hidden /> {photo} attached
          </p>
        ) : (
          <DashedAction
            icon={<Camera className="size-5" aria-hidden />}
            title="Add a photo of the pack"
            hint="Helps Mama and helpers pick the right one"
            onClick={() => photoInput.current?.click()}
          />
        )}
        <input
          ref={photoInput}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => setPhoto(e.target.files?.[0]?.name ?? null)}
        />

        <Button type="submit" block className="mt-auto" disabled={!times.length}>
          Save medicine
        </Button>
      </form>
    </main>
  );
}
