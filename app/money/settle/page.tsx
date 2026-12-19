"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, Bell, Camera, Check } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip, DashedAction, SectionLabel, TitleBar } from "@/components/ui/form";
import { expenses, helperFloatFundedBy, memberById, settlements, splitShares } from "@/lib/mock";
import { balances, formatNaira } from "@/lib/money";

const methods = ["Bank transfer", "Cash", "Mobile money", "Other"] as const;

/** 20 · Settle up */
export default function SettleUpPage() {
  const router = useRouter();
  const proofInput = useRef<HTMLInputElement>(null);
  const { total, byMember } = balances(expenses, splitShares, { helperId: "m-bisi", helperFundedBy: helperFloatFundedBy, settlements });
  const sorted = Object.entries(byMember).sort((a, b) => a[1] - b[1]);
  const [debtorId, debtorBal] = sorted[0];
  const [creditorId] = sorted[sorted.length - 1];
  const debtor = memberById(debtorId)!;
  const creditor = memberById(creditorId)!;
  const owed = Math.max(0, -debtorBal);
  const share = Math.round((total * (splitShares[debtorId] ?? 0)) / 100);
  const alreadyPaid = share - owed;

  const [amountText, setAmountText] = useState(String(owed));
  const [method, setMethod] = useState<(typeof methods)[number]>("Bank transfer");
  const [proof, setProof] = useState<string | null>(null);
  const [reminded, setReminded] = useState(false);
  const amount = Number(amountText.replace(/\D/g, "")) || 0;

  if (owed === 0) {
    return (
      <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
        <TitleBar title="Settle up" backHref="/money" />
        <p className="my-auto text-center text-body text-muted">Everyone is settled up for this month.</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Settle up" backHref="/money" />

      <section className="flex flex-col items-center gap-2.5 rounded-hero bg-primary p-5 text-inverse">
        <div className="flex items-center gap-3.5">
          <Avatar initials={debtor.initials} tone={debtor.tone} size={56} label={debtor.name} />
          <ArrowRight className="size-[22px]" aria-hidden />
          <Avatar initials={creditor.initials} tone={creditor.tone} size={56} label={creditor.name} />
        </div>
        <p className="text-body-strong">
          {debtor.name} owes {creditor.name}
        </p>
        <p className="text-display">{formatNaira(owed)}</p>
        <p className="text-caption opacity-80">December · based on agreed shares</p>
      </section>

      <Card className="flex flex-col py-2.5">
        <dl>
          {[
            ["December family costs", formatNaira(total)],
            [`${debtor.name}’s share (${splitShares[debtorId]}%)`, formatNaira(share)],
            [`${debtor.name} already paid`, formatNaira(alreadyPaid)],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between py-[7px]">
              <dt className="text-small text-muted">{k}</dt>
              <dd className="text-body-strong">{v}</dd>
            </div>
          ))}
          <div className="mt-1 flex items-baseline justify-between border-t border-line pt-2.5 pb-1">
            <dt className="text-body-strong">Left to settle</dt>
            <dd className="text-body-strong text-primary">{formatNaira(owed)}</dd>
          </div>
        </dl>
      </Card>

      <form
        className="flex flex-1 flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: insert into `settlements` and post to the activity feed.
          router.push("/money");
        }}
      >
        <section className="flex flex-col gap-3">
          <SectionLabel>Record a payment</SectionLabel>
          <label className="flex flex-col gap-1.5" htmlFor="paid">
            <span className="text-small">Amount paid</span>
            <input
              id="paid"
              inputMode="numeric"
              value={amount ? formatNaira(amount) : ""}
              placeholder="₦0"
              onChange={(e) => setAmountText(e.target.value)}
              className="w-full rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 py-[13px] text-body focus:border-primary focus:outline-none"
            />
          </label>
          <div role="radiogroup" aria-label="Payment method" className="flex flex-wrap gap-2">
            {methods.map((m) => (
              <Chip key={m} selected={method === m} onClick={() => setMethod(m)}>
                {m}
              </Chip>
            ))}
          </div>
          {proof ? (
            <p className="flex items-center gap-2 rounded-2xl bg-success-tint p-3.5 text-small text-success">
              <Check className="size-[18px]" aria-hidden /> {proof} attached
            </p>
          ) : (
            <DashedAction
              icon={<Camera className="size-5" aria-hidden />}
              title="Add proof (optional)"
              hint="A screenshot of the transfer"
              onClick={() => proofInput.current?.click()}
            />
          )}
          <input ref={proofInput} type="file" accept="image/*" className="hidden" onChange={(e) => setProof(e.target.files?.[0]?.name ?? null)} />
        </section>

        <div className="mt-auto flex flex-col gap-2.5 pt-2">
          <Button type="submit" block disabled={!amount}>
            Mark as paid
          </Button>
          <Button type="button" variant="secondary" block onClick={() => setReminded(true)} disabled={reminded}>
            {reminded ? <Check className="size-[18px]" aria-hidden /> : <Bell className="size-[18px]" aria-hidden />}
            {reminded ? `Reminder sent to ${debtor.name}` : `Send ${debtor.name} a friendly reminder`}
          </Button>
          <p className="text-center text-caption text-muted">Kinfold doesn’t move money. Pay each other as usual, then record it here.</p>
        </div>
      </form>
    </main>
  );
}
