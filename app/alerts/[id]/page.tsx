import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MessageCircle, Phone, TriangleAlert } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { ListRow, SectionLabel, TitleBar } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { alertDetails, memberById, parent, type AlertStep } from "@/lib/mock";
import { formatLocalTime } from "@/lib/time";
import { HandleAlert } from "./handle-alert";

export async function generateStaticParams() {
  return alertDetails.map((a) => ({ id: a.id }));
}

/** 19 · Missed check-in alert */
export default function AlertPage({ params }: PageProps<"/alerts/[id]">) {
  return (
    <Suspense fallback={<main className="flex-1" aria-busy />}>
      {params.then(({ id }) => (
        <AlertContent id={id} />
      ))}
    </Suspense>
  );
}

const dot: Record<AlertStep["tone"], string> = { neutral: "bg-muted", warning: "bg-warning", danger: "bg-danger" };

function AlertContent({ id }: { id: string }) {
  const alert = alertDetails.find((a) => a.id === id);
  if (!alert) notFound();
  const kemi = memberById("m-kemi")!;
  const helper = memberById("m-bisi")!;

  return (
    <main className="flex flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Alert" backHref="/today" />

      <section className="flex flex-col gap-3 rounded-hero bg-danger-tint p-5">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-danger text-inverse">
          <TriangleAlert className="size-6" aria-hidden />
        </span>
        <h1 className="text-h1">{alert.title}</h1>
        <p className="text-small text-muted">{alert.subject}</p>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>What happened</SectionLabel>
        <Card>
          <ol>
            {alert.steps.map((s, i) => {
              const last = i === alert.steps.length - 1;
              return (
                <li key={s.time} className="flex gap-3">
                  <span className="flex w-3 flex-col items-center pt-1.5" aria-hidden>
                    <span className={cn("size-2.5 shrink-0 rounded-full", dot[s.tone])} />
                    {!last && <span className="mt-1 w-0.5 flex-1 bg-line" />}
                  </span>
                  <span className={cn("flex flex-col gap-0.5", !last && "pb-3")}>
                    <span className={cn("text-body-strong", s.tone === "danger" && "text-danger")}>{s.text}</span>
                    <span className="text-caption text-muted">
                      {alert.day} · {formatLocalTime(s.time)} her time
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </Card>
      </section>

      <a
        href={`tel:${parent.phone.replace(/\s/g, "")}`}
        className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-primary px-5 py-[15px] text-[15px] font-bold text-inverse"
      >
        <Phone className="size-[18px]" aria-hidden /> Call {parent.displayName.split(" ")[0]}
      </a>
      <Card className="py-0">
        <ul>
          <ListRow
            href={`https://wa.me/?text=${encodeURIComponent(`Hi ${kemi.name}, can you check on Mama? Her ${alert.subject.toLowerCase()} was missed.`)}`}
            lead={<Avatar initials={kemi.initials} tone={kemi.tone} label={kemi.name} />}
            title={`Ask ${kemi.name} to check on her`}
            hint="Nearest family · 15 min away"
          />
          <ListRow
            href={`https://wa.me/?text=${encodeURIComponent(`Hello ${helper.name}, is Mama okay? She missed her check-in.`)}`}
            lead={<Avatar initials={helper.initials} tone={helper.tone} label={helper.name} />}
            title={`Message ${helper.name}`}
            hint="Helper · on WhatsApp"
            trailing={<MessageCircle className="size-[18px] text-muted" aria-hidden />}
          />
        </ul>
      </Card>

      <HandleAlert />
    </main>
  );
}
