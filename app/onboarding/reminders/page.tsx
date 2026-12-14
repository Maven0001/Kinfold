"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  MessageCircle,
  MessageSquareText,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import { FlowHeader } from "@/components/ui/form";
import { cn } from "@/lib/cn";

type Channel = "whatsapp" | "voice" | "sms";

const channels: {
  id: Channel;
  icon: LucideIcon;
  title: string;
  body: string;
  tag?: string;
}[] = [
  {
    id: "whatsapp",
    icon: MessageCircle,
    title: "WhatsApp message",
    body: "Reply 1, 2 or 3. Best if she reads messages.",
    tag: "Recommended",
  },
  {
    id: "voice",
    icon: Phone,
    title: "Voice call",
    body: "An automated call: “Press 1 if you have taken it.” Best for low vision.",
  },
  {
    id: "sms",
    icon: MessageSquareText,
    title: "SMS text",
    body: "Works on any phone, no internet needed.",
  },
];

const escalation = [
  ["30 min", "Send a second reminder"],
  ["1 hour", "Call her phone automatically"],
  ["2 hours", "Alert Kemi (nearest) and Tunde"],
] as const;

/** 10 · Onboarding 2/2: how Mum gets reminders */
export default function RemindersPage() {
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [sent, setSent] = useState(false);

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <FlowHeader step={2} total={2} backHref="/onboarding/parent" />

      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1">How should Mama get reminders?</h1>
        <p className="text-body text-muted">
          Pick what she already uses. You can change it any time.
        </p>
      </div>

      <div
        role="radiogroup"
        aria-label="Reminder channel"
        className="flex flex-col gap-3"
      >
        {channels.map(({ id, icon: Icon, title, body, tag }) => {
          const on = channel === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setChannel(id)}
              className={cn(
                "flex items-start gap-3 rounded-[18px] p-3.5 text-left transition-colors",
                on
                  ? "border-2 border-primary bg-primary-tint"
                  : "border border-line bg-surface",
              )}
            >
              <IconTile
                className={
                  on ? "bg-primary text-inverse" : "bg-subtle text-muted"
                }
              >
                <Icon className="size-5" aria-hidden />
              </IconTile>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex items-center gap-2">
                  <span className="text-body-strong">{title}</span>
                  {tag && <Badge status="done">{tag}</Badge>}
                </span>
                <span className="text-caption text-muted">{body}</span>
              </span>
              <span
                aria-hidden
                className={cn(
                  "mt-1 size-5 shrink-0 rounded-full",
                  on
                    ? "border-[6px] border-primary bg-surface"
                    : "border-2 border-line",
                )}
              />
            </button>
          );
        })}
      </div>

      <Card className="flex flex-col gap-2.5">
        <p className="flex items-center gap-2 text-body-strong">
          <Bell className="size-[18px] text-accent" aria-hidden /> If she
          doesn’t reply
        </p>
        <ol className="flex flex-col gap-2.5">
          {escalation.map(([time, action]) => (
            <li key={time} className="flex items-center gap-2.5">
              <span className="w-16 shrink-0 rounded-lg bg-subtle py-1 text-center text-caption">
                {time}
              </span>
              <span className="text-small text-muted">{action}</span>
            </li>
          ))}
        </ol>
      </Card>

      <div className="mt-auto flex flex-col gap-2.5">
        {sent ? (
          <Button href="/today/new" block>
            Test sent · Continue
          </Button>
        ) : (
          // Phase 2: call the messaging provider. For now, simulate the send.
          <Button block onClick={() => setSent(true)}>
            Send Mama a test message
          </Button>
        )}
        <Link
          href="/today/new"
          className="py-1 text-center text-small text-muted"
        >
          Skip for now
        </Link>
      </div>
    </main>
  );
}
