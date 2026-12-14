import { Plus, Share2, Users } from "lucide-react";
import { IconButton, PageHeader } from "@/components/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { currentUser, members, parent, parentChannel, tasksThisMonth, type Member } from "@/lib/mock";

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
          <IconButton label="Share invite link">
            <Share2 className="size-5" />
          </IconButton>
        }
      />

      <Card className="flex flex-col gap-3">
        <p className="text-overline text-muted">Caring for</p>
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

      <Button block>Invite a family member</Button>
    </main>
  );
}
