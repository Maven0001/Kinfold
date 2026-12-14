"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Camera, Car, Check, HeartPulse, Pill, ShoppingBasket, Users, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { Chip, Field, Segmented, TitleBar } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { members, ngnToGbp, splitShares, type ExpenseCategory } from "@/lib/mock";
import { formatNaira } from "@/lib/money";

const categories: { id: ExpenseCategory; label: string; icon: LucideIcon }[] = [
  { id: "medicine", label: "Medicine", icon: Pill },
  { id: "clinic", label: "Clinic", icon: HeartPulse },
  { id: "groceries", label: "Groceries", icon: ShoppingBasket },
  { id: "caregiver", label: "Caregiver", icon: Users },
  { id: "transport", label: "Transport", icon: Car },
];

type Split = "equal" | "family" | "one";

const family = members.filter((m) => m.role !== "helper");

/** Who owes what for this expense under the chosen split rule. */
function splitAmounts(amount: number, rule: Split, payerId: string) {
  if (rule === "one") return [{ id: payerId, amount }];
  return family.map((m) => ({
    id: m.id,
    amount: Math.round(rule === "equal" ? amount / family.length : (amount * (splitShares[m.id] ?? 0)) / 100),
  }));
}

/** 11 · Add expense */
export default function AddExpensePage() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [amountText, setAmountText] = useState("26700");
  const [category, setCategory] = useState<ExpenseCategory>("groceries");
  const [payer, setPayer] = useState("m-bisi");
  const [split, setSplit] = useState<Split>("family");
  const [receipt, setReceipt] = useState<string | null>("receipt_shoprite_0912.jpg");

  const amount = Number(amountText.replace(/\D/g, "")) || 0;
  const payerFor = payer === "m-bisi" ? "m-tunde" : payer; // the helper's float is funded by Tunde
  const parts = splitAmounts(amount, split, payerFor);

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <TitleBar title="Add expense" backHref="/money" close />

      <form
        className="flex flex-1 flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: insert into Supabase `expenses` and upload the receipt to Storage.
          router.push("/money");
        }}
      >
        <div className="flex flex-col items-center gap-2 py-2">
          <span className="rounded-full bg-subtle px-3 py-1 text-caption">NGN</span>
          <label className="sr-only" htmlFor="amount">
            Amount in naira
          </label>
          <input
            id="amount"
            inputMode="numeric"
            value={amount ? formatNaira(amount) : ""}
            placeholder="₦0"
            onChange={(e) => setAmountText(e.target.value)}
            className="w-full bg-transparent text-center text-[40px] leading-[48px] font-extrabold tracking-[-0.02em] text-ink focus:outline-none"
          />
          <p className="text-caption text-muted">≈ £{(amount * ngnToGbp).toFixed(2)} · rate updated today</p>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small">Category</legend>
          <div role="radiogroup" aria-label="Category" className="flex flex-wrap gap-2">
            {categories.map(({ id, label, icon: Icon }) => (
              <Chip key={id} selected={category === id} icon={<Icon className="size-3.5" aria-hidden />} onClick={() => setCategory(id)}>
                {label}
              </Chip>
            ))}
          </div>
        </fieldset>

        <Field label="What was it for?" defaultValue="Weekly groceries for Mama" />

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small">Paid by</legend>
          <div role="radiogroup" aria-label="Paid by" className="flex gap-3.5">
            {members.map((m) => {
              const on = payer === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setPayer(m.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <Avatar initials={m.initials} tone={m.tone} size={48} label={m.name} className={cn(on && "ring-[3px] ring-primary ring-offset-2 ring-offset-canvas")} />
                  <span className={cn("text-caption", on ? "text-primary" : "text-muted")}>{m.role === "helper" ? "Helper float" : m.name}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-2.5">
          <IconTile size={48} className="rounded-[10px] bg-subtle text-muted">
            <Camera className="size-[22px]" aria-hidden />
          </IconTile>
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-strong">{receipt ?? "No receipt yet"}</p>
            <p className={cn("text-caption", receipt ? "text-success" : "text-muted")}>
              {receipt ? "Attached" : "A photo of the receipt builds trust"}
            </p>
          </div>
          {receipt ? (
            <Check className="size-5 text-success" aria-hidden />
          ) : (
            <button type="button" className="text-small text-primary" onClick={() => fileInput.current?.click()}>
              Add
            </button>
          )}
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => setReceipt(e.target.files?.[0]?.name ?? null)}
          />
        </div>
        {receipt && (
          <button type="button" className="-mt-2 self-start text-caption text-muted underline" onClick={() => setReceipt(null)}>
            Remove receipt
          </button>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-small">Split</span>
          <Segmented
            label="Split rule"
            value={split}
            onChange={setSplit}
            options={[
              { value: "equal", label: "Equally" },
              { value: "family", label: "Family %" },
              { value: "one", label: "One person" },
            ]}
          />
          <p className="text-caption text-muted" aria-live="polite">
            {parts.map((p) => `${members.find((m) => m.id === p.id)?.name} ${formatNaira(p.amount)}`).join(" · ")}
          </p>
        </div>

        <Button type="submit" block className="mt-auto" disabled={!amount}>
          Save expense
        </Button>
      </form>
    </main>
  );
}
