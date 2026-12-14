import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { helperLinks, memberById, members, parent } from "@/lib/mock";
import { HelperTasks } from "./helper-tasks";

export async function generateStaticParams() {
  return helperLinks.map((l) => ({ token: l.token }));
}

export const metadata: Metadata = {
  title: "Today’s tasks · Kinfold",
  robots: { index: false, follow: false },
};

/**
 * 07 · Helper link (no login).
 * Phase 2: the token is a signed, expiring value; look up its hash server-side
 * and only expose that day's tasks.
 */
export default function HelperPage({ params }: PageProps<"/h/[token]">) {
  // URL params stream in under Suspense so the page shell can render instantly.
  return (
    <Suspense fallback={<main className="flex-1" aria-busy />}>
      {params.then(({ token }) => (
        <HelperContent token={token} />
      ))}
    </Suspense>
  );
}

function HelperContent({ token }: { token: string }) {
  const link = helperLinks.find((l) => l.token === token);
  if (!link) notFound();

  const helper = memberById(link.helperId);
  const sender = memberById(link.sentById);
  const family = members.filter((m) => m.role !== "helper").map((m) => m.name);
  const open = link.tasks.filter((t) => !t.done).length;

  return (
    <main className="flex flex-col gap-3.5 px-5 pt-6 pb-8">
      <section className="flex flex-col gap-1.5 rounded-hero bg-accent-tint p-[18px]">
        <p className="flex items-center gap-1.5 text-caption text-accent">
          <ShieldCheck className="size-3.5" aria-hidden /> Secure link from {sender?.name} · no account needed
        </p>
        <h1 className="text-h1">Hello {helper?.name}</h1>
        <p className="text-body text-muted">
          {link.tasks.length} tasks for {parent.displayName} today, {link.dateLabel}. {open} still to do.
        </p>
      </section>

      <HelperTasks initialTasks={link.tasks} familyNames={family} />
    </main>
  );
}
