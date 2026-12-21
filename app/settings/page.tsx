"use client";

import { useState } from "react";
import { Bell, Download, Globe, LogOut, MessageCircle, Moon, ShieldCheck, Trash2, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card, IconTile } from "@/components/ui/card";
import { ListRow, SectionLabel, Switch, TitleBar } from "@/components/ui/form";
import { currentUser, memberById, notificationPrefs, parent, reminderSettings } from "@/lib/mock";

function Tile({ icon: Icon, danger }: { icon: LucideIcon; danger?: boolean }) {
  return (
    <IconTile className={danger ? "bg-danger-tint text-danger" : "bg-primary-tint text-primary"}>
      <Icon className="size-5" aria-hidden />
    </IconTile>
  );
}

/** 22 · Settings */
export default function SettingsPage() {
  const me = memberById(currentUser.id)!;
  const [prefs, setPrefs] = useState(() => Object.fromEntries(notificationPrefs.map((p) => [p.id, p.on])));
  const mama = parent.displayName.split(" ")[0];

  return (
    <main className="flex flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Settings" backHref="/family" />

      <Card className="py-0">
        <ul>
          <ListRow
            onClick={() => {}}
            lead={<Avatar initials={me.initials} tone={me.tone} size={48} label={currentUser.fullName} />}
            title={currentUser.fullName}
            hint={`${currentUser.email} · ${currentUser.city}`}
          />
        </ul>
      </Card>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>{mama}’s reminders</SectionLabel>
        <Card className="py-0">
          {/* Phase 2: each row opens its own edit screen (channel reuses onboarding screen 10). */}
          <ul>
            <ListRow href="/onboarding/reminders" lead={<Tile icon={MessageCircle} />} title="Reminder channel" value={reminderSettings.channel} />
            <ListRow onClick={() => {}} lead={<Tile icon={Globe} />} title="Language" value={reminderSettings.language} />
            <ListRow onClick={() => {}} lead={<Tile icon={Moon} />} title="Quiet hours" value={reminderSettings.quietHours} />
            <ListRow onClick={() => {}} lead={<Tile icon={Bell} />} title="If she doesn’t reply" value={reminderSettings.escalation} />
          </ul>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Notify me about</SectionLabel>
        <Card className="py-0">
          <ul>
            {notificationPrefs.map((p) => (
              <ListRow
                key={p.id}
                title={p.title}
                hint={p.hint}
                trailing={
                  <Switch
                    checked={prefs[p.id]}
                    disabled={p.locked}
                    label={p.title}
                    onChange={(v) => setPrefs((s) => ({ ...s, [p.id]: v }))}
                  />
                }
              />
            ))}
          </ul>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Privacy &amp; data</SectionLabel>
        <Card className="py-0">
          <ul>
            <ListRow onClick={() => {}} lead={<Tile icon={ShieldCheck} />} title="Who can see what" />
            <ListRow onClick={() => {}} lead={<Tile icon={Download} />} title="Download family data" />
            <ListRow onClick={() => {}} lead={<Tile icon={LogOut} danger />} title="Leave this family" danger />
            <ListRow
              onClick={() => {}}
              lead={<Tile icon={Trash2} danger />}
              title={`Delete ${mama}’s data`}
              hint="Removes everything for every member"
              danger
            />
          </ul>
        </Card>
      </section>

      <p className="text-center text-caption text-muted">Kinfold 0.1</p>
    </main>
  );
}
