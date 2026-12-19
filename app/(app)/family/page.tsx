import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, HeartPulse, Link2, Plus, Settings, Share2, Users } from "lucide-react";
import { IconButton, PageHeader } from "@/components/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import {
  currentUser,
  emergencyCards,
  members,
  parent,
  parentChannel,
  tasksThisMonth,
  type Member,
} from "@/lib/mock";

function ShortcutRow({ href, icon, tone, title, hint }: { href: string; icon: ReactNode; tone: string; title: string; hint: string }) {
  return (
    <li className="border-b border-line last:border-b-0">
      <Link href={href} className="flex items-center gap-3 py-[11px]">
        <IconTile className={tone}>{icon}</IconTile>
        <span className="min-w-0 flex-1">
          <span className="block text-body-strong">{title}</span>
          <span className="block text-caption text-muted">{hint}</span>
        </span>
        <ChevronRight className="size-[18px] text-muted" aria-hidden />
      </Link>
    </li>
  );
}

const roleLabel: Record<Member["role"], string> = { admin: "Admin", family: "Family", helper: "Helper" };
const roleDetail: Record<Member["role"], string> = { admin: "Coordinator", family: "Family", helper: "Home helper" };

/** 08 · Family (members & roles) */
export default function FamilyPage() {
  const totalTasks = Object.values(tasksThisMonth).reduce((s, n) => s + n, 0);
  const [topId, topCount] = Object.entries(tasksThisMonth).sort((a, b) => b[1] - a[1])[0] ?? [];
  const top = members.find((m) => m.id === topId);
  const topPct = totalTasks ? Math.round(((topCount ?? 0) / totalTasks) * 100) : 0;

  return (
    <main className="flex flex-col gap-3.5 px-5 pt-5 pb-6">
      <PageHeader
        eyebrow="Adebayo family"
        title="Family"
        action={
          <div className="flex gap-2">
            <IconButton label="Share invite link" href="/family/invite">
              <Share2 className="size-5" />
            </IconButton>
            <IconButton label="Settings" href="/settings">
              <Settings className="size-5" />
            </IconButton>
          </div>
        }
      />

      <Card className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="text-overline text-muted">Caring for</p>
          <Link href="/family/parent" className="text-small text-primary">
            Edit details
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Avatar initials={parent.initials} tone="primary" size={44} label={parent.name} />
          <div className="min-w-0 flex-1">
            <p className="text-body-strong">Mama {parent.name}</p>
            <p className="text-caption text-muted">
              {parent.city} · check-ins by {parentChannel}
            </p>
          </div>
          <Badge status="done">Active</Badge>
        </div>
        <button className="flex items-center gap-2 rounded-xl border-[1.5px] border-dashed border-line px-3 py-2.5 text-small text-primary">
          <Plus className="size-[18px]" aria-hidden />
          Add another parent (e.g. Baba)
        </button>
      </Card>

      <div className="mt-1 flex items-center justify-between">
        <h2 className="text-h2">Members · {members.length}</h2>
        <button className="text-small text-primary">Manage roles</button>
      </div>
      <Card className="py-1">
        <ul>
          {members.map((m) => (
            <li key={m.id} className="flex items-center gap-3 border-b border-line py-[11px] last:border-b-0">
              <Avatar initials={m.initials} tone={m.tone} label={m.name} />
              <div className="min-w-0 flex-1">
                <p className="text-body-strong">
                  {m.name}
                  {m.id === currentUser.id && " (you)"}
                </p>
                <p className="text-caption text-muted">
                  {m.role === "helper"
                    ? `${roleDetail.helper} · link access only`
                    : `${m.city} · ${roleDetail[m.role]} · ${tasksThisMonth[m.id] ?? 0} tasks this month`}
                </p>
              </div>
              <Badge status={m.role === "helper" ? "pending" : "info"}>{roleLabel[m.role]}</Badge>
            </li>
          ))}
        </ul>
      </Card>

      {top && (
        <section className="flex items-center gap-3 rounded-[18px] bg-primary-tint px-3.5 py-3">
          <Users className="size-5 shrink-0 text-primary" aria-hidden />
          <div>
            <p className="text-body-strong">
              {top.name} did {topPct}% of care tasks this month
            </p>
            <p className="text-caption text-muted">Send a thank-you or share more tasks</p>
          </div>
        </section>
      )}

      <Card className="py-1">
        <ul>
          <ShortcutRow href={`/card/${emergencyCards[0].slug}`} icon={<HeartPulse className="size-5" />} tone="bg-danger-tint text-danger" title="Emergency health card" hint="Share, print or keep on the fridge" />
          <ShortcutRow href="/family/helper" icon={<Link2 className="size-5" />} tone="bg-accent-tint text-accent" title="Mrs Bisi’s tasks" hint="Set her daily list and share her link" />
        </ul>
      </Card>

      <Button block href="/family/invite">
        Invite a family member
      </Button>
    </main>
  );
}
