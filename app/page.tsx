import { Check, Receipt } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { invites } from "@/lib/mock";

const previews = [
  { icon: Check, tile: "bg-success-tint text-success", title: "Mum took her 8:00 AM pills", sub: "2 min ago · via WhatsApp" },
  { icon: Receipt, tile: "bg-primary-tint text-primary", title: "Kemi logged ₦24,800 at the pharmacy", sub: "Receipt attached" },
];

/** 01 · Welcome */
export default function WelcomePage() {
  return (
    <main className="flex flex-1 flex-col gap-6 px-5 pt-6 pb-8">
      <section aria-hidden className="flex flex-col items-center gap-3.5 rounded-[28px] bg-primary-tint px-5 py-7">
        <div className="flex -space-x-2.5">
          <Avatar initials="TA" tone="accent" size={48} className="ring-[3px] ring-surface" />
          <Avatar initials="KA" tone="success" size={48} className="ring-[3px] ring-surface" />
          <Avatar initials="DA" tone="warning" size={48} className="ring-[3px] ring-surface" />
        </div>
        <p className="text-caption text-primary">London · Ibadan · Lagos</p>
        <Avatar initials="MA" tone="primary" size={72} />
        {previews.map(({ icon: Icon, tile, title, sub }) => (
          <div key={title} className="flex w-full items-center gap-3 rounded-2xl bg-surface px-3.5 py-3 shadow-[0_6px_16px_rgba(15,51,46,0.08)]">
            <IconTile size={36} className={tile}>
              <Icon className="size-[18px]" />
            </IconTile>
            <div className="min-w-0">
              <p className="text-small text-ink">{title}</p>
              <p className="text-caption text-muted">{sub}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2.5">
        <p className="text-overline text-accent">Kinfold</p>
        <h1 className="text-display text-ink">Care for Mum and Dad together, from anywhere.</h1>
        <p className="text-body text-muted">
          Medication reminders, check-ins and shared costs in one place. Your parents don’t need to install anything.
        </p>
      </section>

      <div className="mt-auto flex flex-col gap-3">
        <Button href="/sign-in" block>
          Create a family space
        </Button>
        {/* Demo: a real invite arrives as a /join/<token> link in WhatsApp or email. */}
        <Button href={`/join/${invites[0].token}`} variant="secondary" block>
          I was invited by family
        </Button>
        <p className="text-center text-caption text-muted">Free for one parent and up to 3 family members</p>
      </div>
    </main>
  );
}
