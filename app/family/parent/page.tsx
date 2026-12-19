"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GripVertical, Plus, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Field, ListRow, SectionLabel, Switch, TitleBar } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { emergencyCards, members, parent } from "@/lib/mock";

const bloodTypes = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−", "Not sure"];

/** Removable tag with an "add" field. */
function TagList({ label, items, onChange, tone }: { label: string; items: string[]; onChange: (v: string[]) => void; tone: "danger" | "primary" }) {
  const [draft, setDraft] = useState("");
  const [adding, setAdding] = useState(false);
  const tag = tone === "danger" ? "bg-danger-tint text-danger" : "bg-primary-tint text-primary";
  return (
    <div className="flex flex-col gap-2">
      <span className="text-small">{label}</span>
      <ul className="flex flex-wrap gap-2">
        {items.map((it) => (
          <li key={it} className={cn("inline-flex items-center gap-1.5 rounded-full py-2 pr-2.5 pl-3.5 text-small", tag)}>
            {it}
            <button type="button" aria-label={`Remove ${it}`} onClick={() => onChange(items.filter((x) => x !== it))}>
              <X className="size-3.5" strokeWidth={2.5} aria-hidden />
            </button>
          </li>
        ))}
        <li>
          {adding ? (
            <input
              autoFocus
              aria-label={`Add to ${label}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => setAdding(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (draft.trim() && !items.includes(draft.trim())) onChange([...items, draft.trim()]);
                  setDraft("");
                  setAdding(false);
                }
              }}
              className="w-36 rounded-full border-[1.5px] border-primary bg-surface px-3.5 py-[7px] text-small focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-dashed border-line px-3.5 py-[7px] text-small text-primary"
            >
              <Plus className="size-3.5" strokeWidth={2.5} aria-hidden /> Add
            </button>
          )}
        </li>
      </ul>
    </div>
  );
}

/** 21 · Edit Mama's details & emergency card */
export default function ParentDetailsPage() {
  const router = useRouter();
  const card = emergencyCards[0];
  const [allergies, setAllergies] = useState(card.allergies);
  const [conditions, setConditions] = useState(card.conditions);
  const [isPublic, setIsPublic] = useState(card.isPublic);
  const contacts = card.contacts.map((c) => ({ ...c, member: members.find((m) => m.name === c.name) }));

  return (
    <main className="flex flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar
        title={`${parent.displayName.split(" ")[0]}’s details`}
        backHref="/family"
        action={
          <button type="submit" form="parent-details" className="text-body-strong text-primary">
            Save
          </button>
        }
      />

      <form
        id="parent-details"
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: update `parents` and `emergency_cards` in Supabase.
          router.push("/family");
        }}
      >
        <div className="flex items-center gap-3.5">
          <Avatar initials={parent.initials} tone="neutral" size={72} label={parent.name} />
          <div>
            <button type="button" className="text-body-strong text-primary">
              Change photo
            </button>
            <p className="text-caption text-muted">Shown on her emergency card</p>
          </div>
        </div>

        <section className="flex flex-col gap-3">
          <SectionLabel>Basics</SectionLabel>
          <Field label="Full name" defaultValue={parent.name} required />
          <div className="flex gap-2.5">
            <Field label="Family calls her" defaultValue="Mama" className="flex-1" />
            <label className="flex w-[110px] shrink-0 flex-col gap-1.5">
              <span className="text-small">Blood type</span>
              <select
                defaultValue={card.bloodType}
                className="w-full rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 py-[13px] text-body focus:border-primary focus:outline-none"
              >
                {bloodTypes.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
          </div>
          <Field label={`Date of birth · ${parent.age} years`} type="date" defaultValue={card.dateOfBirth} />
        </section>

        <section className="flex flex-col gap-3">
          <SectionLabel>Health</SectionLabel>
          <TagList label="Allergies" items={allergies} onChange={setAllergies} tone="danger" />
          <TagList label="Conditions" items={conditions} onChange={setConditions} tone="primary" />
        </section>

        <section className="flex flex-col gap-3">
          <SectionLabel>Doctor</SectionLabel>
          <Field label="Doctor and hospital" defaultValue={`${card.doctor.name} · ${card.doctor.place}`} />
          <Field label="Clinic phone" type="tel" defaultValue={card.doctor.phone} />
        </section>

        <section className="flex flex-col gap-2.5">
          <SectionLabel>Emergency contacts</SectionLabel>
          <Card className="py-0">
            <ul>
              {contacts.map((c, i) => (
                <ListRow
                  key={c.phone}
                  lead={<Avatar initials={c.member?.initials ?? c.name.slice(0, 2).toUpperCase()} tone={c.member?.tone ?? "neutral"} label={c.name} />}
                  title={`${c.name} (${c.relation.split(",")[0]})`}
                  hint={`${c.relation.split(", ")[1] ?? ""} · ${c.phone}`}
                  value={i === 0 ? "1st" : i === 1 ? "2nd" : `${i + 1}th`}
                  trailing={<GripVertical className="size-[18px] text-muted" aria-label="Drag to reorder" />}
                />
              ))}
            </ul>
          </Card>
          <p className="text-caption text-muted">Shown on the emergency card in this order.</p>
        </section>

        <Card className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-body-strong">Public emergency card</p>
            <p className="text-caption text-muted">Anyone with the link or QR code can see it. Hidden from search engines.</p>
          </div>
          <Switch checked={isPublic} onChange={setIsPublic} label="Public emergency card" />
        </Card>
      </form>
    </main>
  );
}
