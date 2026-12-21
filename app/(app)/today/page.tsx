import {
  Bell,
  Calendar,
  ChevronDown,
  HeartPulse,
  MessageCircle,
  Phone,
  Pill,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, IconTile } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import {
  alerts,
  currentUser,
  lastCheckin,
  memberById,
  nextAppointment,
  parent,
  todaySchedule,
  type ScheduleItem,
} from "@/lib/mock";
import { formatLocalTime, greeting, nowIn } from "@/lib/time";

/** 02 · Today (family dashboard) */
export default function TodayPage() {
  const done = todaySchedule.filter((s) => s.status === "taken").length;
  const total = todaySchedule.length;
  const allGood = !todaySchedule.some((s) => s.status === "missed");
  const escort = memberById(nextAppointment.escortId);

  return (
    <main className="flex flex-col gap-3 px-5 pt-5 pb-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <p className="text-small text-muted">
            <Suspense fallback="Hello">
              <Greeting timezone={currentUser.timezone} />
            </Suspense>
            , {currentUser.firstName}
          </p>
          <h1 className="text-h1">Mum’s day</h1>
        </div>
        <Link
          href="/activity"
          aria-label="Notifications, new activity"
          className="relative inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface"
        >
          <Bell className="size-5" />
          <span className="absolute top-[7px] right-[7px] size-[9px] rounded-full border-2 border-surface bg-accent" />
        </Link>
      </header>

      {/* Parent switcher */}
      <button className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pr-3.5 pl-1.5 text-left">
        <Avatar initials={parent.initials} tone="primary" size={36} label={parent.displayName} />
        <span className="min-w-0 flex-1">
          <span className="block text-body-strong">
            {parent.displayName}, {parent.age}
          </span>
          <span className="block text-caption text-muted">
            {parent.city}
            <Suspense fallback={null}>
              <LocalClock timezone={parent.timezone} />
            </Suspense>
          </span>
        </span>
        <ChevronDown className="size-[18px] text-muted" aria-hidden />
      </button>

      {/* Status hero */}
      <section className="flex flex-col gap-3 rounded-hero bg-primary p-[18px] text-inverse">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-h2">{allGood ? "All good so far today" : "Needs attention"}</h2>
            <p className="text-caption opacity-80">
              Last check-in {formatLocalTime(lastCheckin.time)} · replied on {lastCheckin.channel}
            </p>
          </div>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15">
            <ShieldCheck className="size-[22px]" aria-hidden />
          </span>
        </div>
        <div className="flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
          {todaySchedule.map((s) => (
            <span key={s.id} className={cn("h-1.5 flex-1 rounded-full", s.status === "taken" ? "bg-accent" : "bg-white/25")} />
          ))}
        </div>
        <p className="text-caption">
          {done} of {total} check-ins done
        </p>
      </section>

      {/* Alerts */}
      {alerts.map((a) => (
        <section key={a.id} role="alert" className="flex gap-3 rounded-[18px] bg-danger-tint p-3.5">
          <TriangleAlert className="size-5 shrink-0 text-danger" aria-hidden />
          <div className="flex flex-col gap-2">
            <Link href={`/alerts/${a.id}`} className="text-body-strong underline-offset-2 hover:underline">
              {a.title}
            </Link>
            <p className="text-small text-muted">{a.body}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${parent.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-[7px] text-caption text-danger"
              >
                <Phone className="size-3.5" aria-hidden /> Call Mum
              </a>
              <Link href={`/alerts/${a.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-[7px] text-caption text-danger">
                <MessageCircle className="size-3.5" aria-hidden /> What happened
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* Schedule */}
      <div className="mt-1 flex items-center justify-between">
        <h2 className="text-h2">Today’s schedule</h2>
        <Link href="/meds" className="text-small text-primary">
          See all
        </Link>
      </div>
      <Card className="py-1">
        <ul>
          {todaySchedule.map((item) => (
            <ScheduleRow key={item.id} item={item} />
          ))}
        </ul>
      </Card>

      {/* Next appointment */}
      <section className="flex items-center gap-3 rounded-[18px] bg-subtle px-3.5 py-3">
        <Calendar className="size-5 text-primary" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-body-strong">
            {nextAppointment.title} · {nextAppointment.when}
          </p>
          <p className="text-caption text-muted">
            {nextAppointment.where} · {escort?.name} is taking her
          </p>
        </div>
        {escort && <Avatar initials={escort.initials} tone={escort.tone} size={32} label={escort.name} />}
      </section>
    </main>
  );
}

/*
 * Time-dependent bits render per request (await connection()) and stream in
 * inside <Suspense>, so the rest of the page can still be prerendered.
 */
async function Greeting({ timezone }: { timezone: string }) {
  await connection();
  return greeting(timezone);
}

async function LocalClock({ timezone }: { timezone: string }) {
  await connection();
  return <> · {nowIn(timezone)} local time</>;
}

function ScheduleRow({ item }: { item: ScheduleItem }) {
  const taken = item.status === "taken";
  const Icon = item.kind === "medication" ? Pill : HeartPulse;
  return (
    <li className="flex items-center gap-3 border-b border-line py-2.5 last:border-b-0">
      <IconTile className={taken ? "bg-success-tint text-success" : "bg-subtle text-muted"}>
        <Icon className="size-5" aria-hidden />
      </IconTile>
      <div className="min-w-0 flex-1">
        <p className="text-body-strong">{item.title}</p>
        <p className="text-caption text-muted">
          {formatLocalTime(item.localTime)} · {item.detail}
        </p>
      </div>
      {taken ? (
        <Badge status="done">Taken {item.confirmedAt && formatLocalTime(item.confirmedAt).replace(" AM", "").replace(" PM", "")}</Badge>
      ) : item.status === "missed" ? (
        <Badge status="missed">Missed</Badge>
      ) : (
        <Badge status="pending">Due</Badge>
      )}
    </li>
  );
}
