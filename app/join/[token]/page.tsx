import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HeartPulse } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { invites, memberById, parent } from "@/lib/mock";
import { JoinForm } from "./join-form";

export async function generateStaticParams() {
  return invites.map((i) => ({ token: i.token }));
}

export const metadata: Metadata = {
  title: "Join your family on Kinfold",
  robots: { index: false, follow: false },
};

/** 15 · Join a family (opened from an invite link) */
export default function JoinPage({ params }: PageProps<"/join/[token]">) {
  return (
    <Suspense fallback={<main className="flex-1" aria-busy />}>
      {params.then(({ token }) => (
        <JoinContent token={token} />
      ))}
    </Suspense>
  );
}

function JoinContent({ token }: { token: string }) {
  const invite = invites.find((i) => i.token === token);
  if (!invite) notFound();
  const from = memberById(invite.invitedById);
  const familySize = 2; // Phase 2: count members of the family this invite belongs to

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-6 pb-8">
      <div className="flex items-center gap-2">
        <span className="inline-flex size-7 items-center justify-center rounded-[9px] bg-primary text-inverse">
          <HeartPulse className="size-3.5" aria-hidden />
        </span>
        <span className="text-body-strong">Kinfold</span>
      </div>

      <section className="flex flex-col gap-3.5 rounded-hero bg-primary p-5 text-inverse">
        <div className="flex items-center gap-2.5">
          {from && <Avatar initials={from.initials} tone={from.tone} size={36} label={from.name} />}
          <p className="text-small">{from?.name} invited you to help care for</p>
        </div>
        <h1 className="text-display">{parent.displayName}</h1>
        <div className="flex items-center gap-2.5 rounded-[14px] bg-white/14 px-3 py-2.5">
          <Avatar initials={parent.initials} tone="neutral" size={36} label={parent.name} />
          <div>
            <p className="text-body-strong">
              {parent.name} · {parent.age}
            </p>
            <p className="text-caption opacity-80">
              {parent.city}, Nigeria · {familySize} family members
            </p>
          </div>
        </div>
      </section>

      <JoinForm defaultName={invite.name} expiresInDays={invite.expiresInDays} />
    </main>
  );
}
