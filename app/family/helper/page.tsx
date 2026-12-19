"use client";

import { useState } from "react";
import { Eye, HeartPulse, MessageCircle, Pill, Plus, ShoppingBasket, Wallet, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import { ListRow, SectionLabel, TitleBar } from "@/components/ui/form";
import { helperFloat, helperLinks, helperSchedule, memberById, type HelperTask } from "@/lib/mock";
import { formatNaira } from "@/lib/money";

const kindIcon: Record<HelperTask["kind"], { icon: LucideIcon; tone: string }> = {
  simple: { icon: Pill, tone: "bg-primary-tint text-primary" },
  "bp-reading": { icon: HeartPulse, tone: "bg-danger-tint text-danger" },
  purchase: { icon: ShoppingBasket, tone: "bg-accent-tint text-accent" },
};

/** 18 · Set up the helper's tasks */
export default function HelperSetupPage() {
  const helper = memberById(helperSchedule.helperId)!;
  const funder = memberById(helperFloat.fundedById);
  const link = helperLinks[0];
  const [active, setActive] = useState(helperSchedule.linkActive);
  const url = `https://kinfold.app/h/${link.token}`;
  const message = `Hello ${helper.name}, here are today’s tasks for Mama: ${url}`;

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title={`${helper.name}’s tasks`} backHref="/family" />

      <Card className="flex items-center gap-3">
        <Avatar initials={helper.initials} tone={helper.tone} size={48} label={helper.name} />
        <div className="min-w-0 flex-1">
          <p className="text-body-strong">{helper.name}</p>
          <p className="text-caption text-muted">
            Helper · {helperSchedule.days}, {helperSchedule.hours}
          </p>
        </div>
        <Badge status={active ? "done" : "pending"}>{active ? "Link on" : "Link off"}</Badge>
      </Card>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Her daily list</SectionLabel>
        <Card className="py-0">
          <ul>
            {link.tasks.map((t) => {
              const { icon: Icon, tone } = kindIcon[t.kind];
              return (
                <ListRow
                  key={t.id}
                  // Phase 2: open an edit sheet for the task.
                  onClick={() => {}}
                  lead={
                    <IconTile className={tone}>
                      <Icon className="size-5" aria-hidden />
                    </IconTile>
                  }
                  title={t.title}
                  hint={t.budget ? `${t.hint} · budget ${formatNaira(t.budget)}` : t.hint}
                />
              );
            })}
          </ul>
        </Card>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-line p-3.5 text-body-strong text-primary"
        >
          <Plus className="size-[18px]" aria-hidden /> Add a task
        </button>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Cash float</SectionLabel>
        <Card className="flex items-center gap-3">
          <IconTile className="bg-accent-tint text-accent">
            <Wallet className="size-5" aria-hidden />
          </IconTile>
          <div className="min-w-0 flex-1">
            <p className="text-body-strong">{formatNaira(helperFloat.amount)} float</p>
            <p className="text-caption text-muted">
              Funded by {funder?.name} · {formatNaira(helperFloat.left)} left
            </p>
          </div>
          <button type="button" className="text-small text-primary">
            Top up
          </button>
        </Card>
      </section>

      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        {active ? (
          <>
            <Button href={`https://wa.me/?text=${encodeURIComponent(message)}`} block>
              <MessageCircle className="size-[18px]" aria-hidden /> Share today’s link on WhatsApp
            </Button>
            <Button href={`/h/${link.token}`} variant="secondary" block>
              <Eye className="size-[18px]" aria-hidden /> Preview what she sees
            </Button>
          </>
        ) : (
          <Button block onClick={() => setActive(true)}>
            Turn the link back on
          </Button>
        )}
        <div className="flex items-center gap-3">
          <p className="flex-1 text-caption text-muted">No account needed. The link changes every week.</p>
          {active && (
            <button type="button" className="text-small text-danger" onClick={() => setActive(false)}>
              Turn off
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
