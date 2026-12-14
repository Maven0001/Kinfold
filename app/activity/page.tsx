"use client";

import { useState } from "react";
import { Check, Receipt, TriangleAlert } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { BackButton, Chip } from "@/components/ui/form";
import { activity as initialActivity, memberById, type Activity, type ActivityKind } from "@/lib/mock";

type Filter = "all" | "checkin" | "money" | "task";
const filters: { id: Filter; label: string; kinds: ActivityKind[] }[] = [
  { id: "all", label: "All", kinds: ["checkin", "task", "money", "alert"] },
  { id: "checkin", label: "Check-ins", kinds: ["checkin", "alert"] },
  { id: "money", label: "Money", kinds: ["money"] },
  { id: "task", label: "Tasks", kinds: ["task"] },
];

/** 12 · Activity feed */
export default function ActivityPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [items, setItems] = useState(initialActivity);
  const kinds = filters.find((f) => f.id === filter)!.kinds;
  const visible = items.filter((a) => kinds.includes(a.kind));
  const days = ["Today", "Yesterday"] as const;

  return (
    <main className="flex flex-col gap-3.5 px-5 pt-5 pb-8">
      <div className="flex items-center gap-3">
        <BackButton href="/today" />
        <h1 className="flex-1 text-h1">Activity</h1>
        <button
          className="text-small text-primary disabled:text-muted"
          disabled={!items.some((a) => a.unread)}
          onClick={() => setItems((prev) => prev.map((a) => ({ ...a, unread: false })))}
        >
          Mark all read
        </button>
      </div>

      <div role="radiogroup" aria-label="Filter activity" className="flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <Chip key={f.id} selected={filter === f.id} icon={null} onClick={() => setFilter(f.id)}>
            {f.label}
          </Chip>
        ))}
      </div>

      {visible.length === 0 && <p className="py-10 text-center text-small text-muted">Nothing here yet.</p>}

      {days.map((day) => {
        const group = visible.filter((a) => a.day === day);
        if (!group.length) return null;
        return (
          <section key={day} className="flex flex-col gap-2">
            <h2 className="text-overline text-muted">{day}</h2>
            <Card className="py-0.5">
              <ul>
                {group.map((a) => (
                  <ActivityRow key={a.id} item={a} />
                ))}
              </ul>
            </Card>
          </section>
        );
      })}
    </main>
  );
}

function ActivityRow({ item }: { item: Activity }) {
  const actor = item.actorId ? memberById(item.actorId) : undefined;
  return (
    <li className="flex items-start gap-3 border-b border-line py-[11px] last:border-b-0">
      {actor ? (
        <Avatar initials={actor.initials} tone={actor.tone} size={36} label={actor.name} />
      ) : (
        <SystemIcon kind={item.kind} />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-small text-ink">{item.title}</p>
        <p className="text-caption text-muted">{item.detail}</p>
      </div>
      {item.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" aria-label="Unread" />}
    </li>
  );
}

function SystemIcon({ kind }: { kind: ActivityKind }) {
  const map = {
    checkin: { Icon: Check, cls: "bg-success-tint text-success" },
    alert: { Icon: TriangleAlert, cls: "bg-danger-tint text-danger" },
    money: { Icon: Receipt, cls: "bg-primary-tint text-primary" },
    task: { Icon: Check, cls: "bg-primary-tint text-primary" },
  }[kind];
  return (
    <span className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full ${map.cls}`}>
      <map.Icon className="size-[18px]" aria-hidden />
    </span>
  );
}
