import { ChevronRight, Clock, Pill, Plus } from "lucide-react";
import { IconButton, PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, IconTile } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { lastWeekAdherencePct, medications, parent, weekAdherence, type Medication } from "@/lib/mock";
import { formatLocalTime } from "@/lib/time";

/** Refill warning when fewer than this many days of pills remain. */
const REFILL_WARNING_DAYS = 7;

/** 03 · Medications */
export default function MedsPage() {
  const reached = weekAdherence.filter((d) => d.due !== null);
  const taken = reached.reduce((s, d) => s + d.taken, 0);
  const due = reached.reduce((s, d) => s + (d.due ?? 0), 0);
  const pct = due ? Math.round((taken / due) * 100) : 0;
  const delta = pct - lastWeekAdherencePct;

  return (
    <main className="flex flex-col gap-3.5 px-5 pt-5 pb-6">
      <PageHeader
        eyebrow={parent.displayName}
        title="Medications"
        action={
          <IconButton label="Add medication" filled href="/meds/new">
            <Plus className="size-5" />
          </IconButton>
        }
      />

      <div role="tablist" aria-label="Medication views" className="flex rounded-[14px] bg-subtle p-1">
        {["Schedule", "Adherence", "Refills"].map((tab, i) => (
          <button
            key={tab}
            role="tab"
            aria-selected={i === 0}
            className={cn(
              "flex-1 rounded-[10px] py-2 text-small",
              i === 0 ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,0.06)]" : "text-muted",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-small text-muted">This week</p>
            <p className="flex items-baseline gap-1.5">
              <span className="text-display">{pct}%</span>
              <span className="text-small text-muted">taken on time</span>
            </p>
          </div>
          <Badge status={delta >= 0 ? "done" : "missed"}>
            {delta >= 0 ? "+" : ""}
            {delta}% vs last week
          </Badge>
        </div>
        <ul className="grid grid-cols-7 gap-1.5" aria-label="Doses taken per day">
          {weekAdherence.map((d, i) => {
            const tone = d.due === null ? "none" : d.taken === d.due ? "good" : d.taken / d.due >= 0.7 ? "partial" : "bad";
            return (
              <li key={i} className="flex flex-col items-center gap-1.5" aria-label={d.due === null ? `${d.day}: upcoming` : `${d.day}: ${d.taken} of ${d.due}`}>
                <span
                  className={cn(
                    "h-[34px] w-full rounded-lg",
                    tone === "good" && "bg-success-tint",
                    tone === "partial" && "bg-warning-tint",
                    tone === "bad" && "bg-danger-tint",
                    tone === "none" && "bg-subtle",
                  )}
                />
                <span
                  className={cn(
                    "size-2 rounded-full",
                    tone === "good" && "bg-success",
                    tone === "partial" && "bg-warning",
                    tone === "bad" && "bg-danger",
                    tone === "none" && "bg-line",
                  )}
                />
                <span className="text-caption text-muted">{d.day}</span>
              </li>
            );
          })}
        </ul>
      </Card>

      <h2 className="mt-1 text-h2">Active medications · {medications.length}</h2>
      <ul className="flex flex-col gap-3.5">
        {medications.map((m) => (
          <MedicationCard key={m.id} med={m} />
        ))}
      </ul>
    </main>
  );
}

function MedicationCard({ med }: { med: Medication }) {
  const daysLeft = Math.floor(med.pillsLeft / med.dailyDoses);
  const lowStock = daysLeft < REFILL_WARNING_DAYS;
  return (
    <li>
      <Card className="flex flex-col gap-2.5 py-3.5">
        <div className="flex items-center gap-3">
          <IconTile className={lowStock ? "bg-warning-tint text-warning" : "bg-primary-tint text-primary"}>
            <Pill className="size-5" aria-hidden />
          </IconTile>
          <div className="min-w-0 flex-1">
            <p className="text-body-strong">
              {med.name} · {med.purpose}
            </p>
            <p className="text-caption text-muted">{med.dose}</p>
          </div>
          <ChevronRight className="size-[18px] text-muted" aria-hidden />
        </div>
        <div className="flex items-center gap-1.5">
          {med.times.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-subtle px-2 py-1 text-caption">
              <Clock className="size-3 text-muted" aria-hidden />
              {formatLocalTime(t)}
            </span>
          ))}
          <span className="flex-1" />
          {lowStock ? (
            <Badge status="pending">
              {med.pillsLeft} left{med.refillBy && ` · refill by ${med.refillBy}`}
            </Badge>
          ) : (
            <span className="text-caption text-muted">{med.pillsLeft} left</span>
          )}
        </div>
      </Card>
    </li>
  );
}
