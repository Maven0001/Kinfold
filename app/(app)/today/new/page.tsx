import Link from "next/link";
import { Bell, Check, ChevronRight, HeartPulse } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { currentUser, emergencyCards } from "@/lib/mock";

const steps = [
  { title: "Add Mama", hint: "Done", href: "/onboarding/parent", done: true },
  { title: "Add her first medicine", hint: "2 min", href: "/meds", done: false },
  { title: "Invite Kemi and Dayo", hint: "Share a link", href: "/family", done: false },
  { title: "Print the emergency card", hint: "Keep it at home", href: `/card/${emergencyCards[0].slug}`, done: false },
];

/** 13 · Today for a brand-new family (empty state + setup checklist) */
export default function TodayEmptyPage() {
  const done = steps.filter((s) => s.done).length;
  return (
    <main className="flex flex-col gap-4 px-5 pt-5 pb-6">
      <PageHeader
        eyebrow={`Welcome, ${currentUser.firstName}`}
        title="Mama’s day"
        action={
          <Link href="/activity" aria-label="Notifications" className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface">
            <Bell className="size-5" />
          </Link>
        }
      />

      <section className="flex flex-col items-center gap-3.5 rounded-[28px] bg-primary-tint px-6 pt-7 pb-6 text-center">
        <span className="inline-flex size-24 items-center justify-center rounded-full border-[10px] border-primary/15 bg-surface text-accent">
          <HeartPulse className="size-10" aria-hidden />
        </span>
        <h2 className="text-h2">Nothing scheduled yet</h2>
        <p className="text-small text-muted">Add Mama’s first medicine and we’ll start daily check-ins tomorrow morning.</p>
      </section>

      <Card className="pt-3.5 pb-1">
        <div className="flex items-center justify-between pb-2.5">
          <h2 className="text-body-strong">Get set up</h2>
          <Badge status="info">
            {done} of {steps.length} done
          </Badge>
        </div>
        <div className="flex gap-1 pb-1.5" aria-hidden>
          {steps.map((s) => (
            <span key={s.title} className={cn("h-1.5 flex-1 rounded-full", s.done ? "bg-primary" : "bg-line")} />
          ))}
        </div>
        <ul>
          {steps.map((s) => (
            <li key={s.title} className="border-b border-line last:border-b-0">
              <Link href={s.href} className="flex items-center gap-3 py-[11px]">
                {s.done ? (
                  <span className="inline-flex size-[26px] items-center justify-center rounded-full bg-success text-inverse">
                    <Check className="size-4" aria-label="Done" />
                  </span>
                ) : (
                  <span className="size-[26px] rounded-full border-2 border-line" aria-hidden />
                )}
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-body-strong", s.done && "text-muted line-through")}>{s.title}</span>
                  <span className="block text-caption text-muted">{s.hint}</span>
                </span>
                <ChevronRight className="size-[18px] text-muted" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
