"use client";

import { useState } from "react";
import { Bell, Check, Copy, Link2, MessageCircle, Users, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ListRow, SectionLabel, TitleBar } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { familyInviteLink, invites, parent, type InviteRole } from "@/lib/mock";

const roles: { id: InviteRole; icon: LucideIcon; title: string; hint: string }[] = [
  { id: "carer", icon: Users, title: "Family carer", hint: "Sees everything, gets alerts and shares costs" },
  { id: "updates", icon: Bell, title: "Updates only", hint: "Sees check-ins and alerts. No money." },
  { id: "helper", icon: Link2, title: "Helper", hint: "Gets a daily task link. No account needed." },
];

const roleName: Record<InviteRole, string> = { carer: "Family carer", updates: "Updates only", helper: "Helper" };

/** 16 · Invite a family member */
export default function InvitePage() {
  const [role, setRole] = useState<InviteRole>("carer");
  const [copied, setCopied] = useState(false);
  const [resent, setResent] = useState<string | null>(null);
  const url = `https://${familyInviteLink}`;
  const message = `Join me on Kinfold to help care for ${parent.displayName}: ${url}`;
  const pending = invites.slice(1); // the first invite is the demo one Kemi already opened

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure origin); the link is still visible to copy by hand.
    }
  }

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Invite family" backHref="/family" close />
      <p className="text-body text-muted">Anyone with this link can join {parent.displayName}’s family space. You choose what they can see.</p>

      <Card className="flex flex-col gap-3">
        <SectionLabel>Invite link</SectionLabel>
        <div className="flex items-center gap-2.5 rounded-[14px] bg-subtle px-3.5 py-3">
          <Link2 className="size-[18px] shrink-0 text-muted" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-body-strong">{familyInviteLink}</span>
        </div>
        <div className="flex gap-2.5">
          <Button
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            className="flex-1"
          >
            <MessageCircle className="size-[18px]" aria-hidden /> WhatsApp
          </Button>
          <Button variant="secondary" className="flex-1" onClick={copy}>
            {copied ? <Check className="size-[18px]" aria-hidden /> : <Copy className="size-[18px]" aria-hidden />}
            {copied ? "Copied" : "Copy link"}
          </Button>
        </div>
        <p className="text-caption text-muted">Link expires in 7 days. You can turn it off any time.</p>
      </Card>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>What can they do?</SectionLabel>
        <div role="radiogroup" aria-label="Role" className="flex flex-col gap-2.5">
          {roles.map(({ id, icon: Icon, title, hint }) => {
            const on = role === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setRole(id)}
                className={cn(
                  "flex items-center gap-3 rounded-[18px] p-3.5 text-left",
                  on ? "border-2 border-primary bg-primary-tint" : "border border-line bg-surface",
                )}
              >
                <span className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-xl", on ? "bg-primary text-inverse" : "bg-subtle text-muted")}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body-strong">{title}</span>
                  <span className="block text-caption text-muted">{hint}</span>
                </span>
                <span aria-hidden className={cn("size-5 shrink-0 rounded-full", on ? "border-[6px] border-primary bg-surface" : "border-2 border-line")} />
              </button>
            );
          })}
        </div>
      </section>

      {pending.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <SectionLabel>Waiting to join</SectionLabel>
          <Card className="py-0">
            <ul>
              {pending.map((i) => (
                <ListRow
                  key={i.token}
                  lead={<Avatar initials={i.initials} tone="neutral" label={i.name} />}
                  title={i.name}
                  hint={`Invited ${i.sentLabel} · ${roleName[i.role]}`}
                  trailing={
                    resent === i.token ? (
                      <Badge status="done">Sent</Badge>
                    ) : (
                      <button type="button" className="text-small text-primary" onClick={() => setResent(i.token)}>
                        Resend
                      </button>
                    )
                  }
                />
              ))}
            </ul>
          </Card>
        </section>
      )}
    </main>
  );
}
