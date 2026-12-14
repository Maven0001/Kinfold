import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { QrCode } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/ui/form";
import { emergencyCards, medications, parent } from "@/lib/mock";
import { formatLocalTime } from "@/lib/time";
import { CardActions } from "./card-actions";

export async function generateStaticParams() {
  return emergencyCards.map((c) => ({ slug: c.slug }));
}

export const metadata: Metadata = {
  title: "Emergency health card · Kinfold",
  // Public but private-by-link: keep it out of search engines.
  robots: { index: false, follow: false },
};

/** 06 · Emergency health card (public, unguessable link; printable) */
export default function EmergencyCardPage({ params }: PageProps<"/card/[slug]">) {
  // URL params stream in under Suspense so the page shell can render instantly.
  return (
    <Suspense fallback={<main className="flex-1" aria-busy />}>
      {params.then(({ slug }) => (
        <CardContent slug={slug} />
      ))}
    </Suspense>
  );
}

function CardContent({ slug }: { slug: string }) {
  const card = emergencyCards.find((c) => c.slug === slug);
  if (!card) notFound();

  const meds = medications.map((m) => `${m.name} ${m.dose.split(" · ")[0]} (${m.times.map(formatLocalTime).join(", ")})`);

  return (
    <main className="flex flex-col gap-3.5 px-5 pt-5 pb-8">
      <div className="grid grid-cols-[40px_1fr_40px] items-center gap-2 print:hidden">
        <BackButton href="/family" />
        <h1 className="text-center text-h2">Emergency card</h1>
        <span />
      </div>

      <article className="overflow-hidden rounded-hero border border-line bg-surface">
        <header className="flex items-center gap-3 bg-danger p-4 text-inverse print:bg-danger">
          <Avatar initials={parent.initials} tone="neutral" size={48} className="bg-surface text-danger" label={parent.name} />
          <div className="min-w-0 flex-1">
            <h2 className="text-h2">{parent.name}</h2>
            <p className="text-caption opacity-85">
              {parent.age} yrs · {card.sex} · {parent.city}
            </p>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-white/18 px-2.5 py-1.5">
            <span className="text-overline">Blood</span>
            <span className="text-h2">{card.bloodType}</span>
          </div>
        </header>

        <div className="flex flex-col gap-3 p-4">
          <Section title="Allergies">
            <div className="flex flex-wrap gap-2">
              {card.allergies.map((a) => (
                <Badge key={a} status="missed">
                  {a}
                </Badge>
              ))}
            </div>
          </Section>
          <Section title="Conditions">
            <div className="flex flex-wrap gap-2">
              {card.conditions.map((c) => (
                <Badge key={c} status="info">
                  {c}
                </Badge>
              ))}
            </div>
          </Section>
          <Section title="Current medications">
            <p className="text-small text-ink">{meds.join(" · ")}</p>
          </Section>

          <hr className="border-line" />

          <dl className="flex flex-col gap-2.5">
            <Row label="Doctor" value={`${card.doctor.name} · ${card.doctor.place}`} />
            {card.contacts.map((c) => (
              <Row key={c.phone} label={`${c.name} (${c.relation})`} value={c.phone} href={`tel:${c.phone.replace(/\s/g, "")}`} />
            ))}
          </dl>
        </div>
      </article>

      <div className="flex items-center gap-3.5 rounded-card bg-subtle p-3.5">
        {/* Phase 2: render a real QR code of this page's URL (e.g. with the `qrcode` package). */}
        <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-xl bg-surface">
          <QrCode className="size-11" aria-label="QR code placeholder" />
        </span>
        <div>
          <p className="text-body-strong">Scan for full card</p>
          <p className="text-caption text-muted">Print and stick it on the fridge or keep a copy in her bag.</p>
        </div>
      </div>

      <CardActions />
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-overline text-muted">{title}</h3>
      {children}
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-small text-muted">{label}</dt>
      <dd className="text-right text-body-strong whitespace-nowrap">
        {href ? (
          <a href={href} className="text-primary">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
