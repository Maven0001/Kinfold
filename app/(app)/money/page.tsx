import Link from "next/link";
import { Calendar, Car, HeartPulse, Pill, Plus, ShoppingBasket, Users, type LucideIcon } from "lucide-react";
import { IconButton, PageHeader } from "@/components/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, IconTile } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import {
  expenses,
  helperFloatFundedBy,
  memberById,
  settlements,
  splitShares,
  type Expense,
  type ExpenseCategory,
} from "@/lib/mock";
import { balances, formatNaira } from "@/lib/money";

const categoryIcon: Record<ExpenseCategory, LucideIcon> = {
  medicine: Pill,
  clinic: HeartPulse,
  caregiver: Users,
  groceries: ShoppingBasket,
  transport: Car,
};

/** Bar colour per member, in the same order as the split legend. */
const memberBar: Record<string, string> = { "m-tunde": "bg-accent", "m-kemi": "bg-success", "m-dayo": "bg-warning" };

/** 05 · Money (shared costs) */
export default function MoneyPage() {
  const { total, byMember } = balances(expenses, splitShares, {
    helperId: "m-bisi",
    helperFundedBy: helperFloatFundedBy,
    settlements,
  });
  // The member who owes the most (most negative balance), if anyone owes.
  const [debtorId, debt] = Object.entries(byMember).sort((a, b) => a[1] - b[1])[0] ?? [];
  const debtor = debt !== undefined && debt < 0 ? memberById(debtorId) : undefined;

  return (
    <main className="flex flex-1 flex-col gap-3.5 px-5 pt-5 pb-4">
      <PageHeader
        eyebrow="December 2026"
        title="Money"
        action={
          <IconButton label="Change month">
            <Calendar className="size-5" />
          </IconButton>
        }
      />

      <section className="flex flex-col gap-3.5 rounded-hero bg-primary p-[18px] text-inverse">
        <p className="text-small opacity-80">Spent on Mum this month</p>
        <p className="text-display">{formatNaira(total)}</p>
        <div className="flex gap-[3px]" aria-hidden>
          {Object.entries(splitShares).map(([id, pct]) => (
            <span key={id} style={{ flexGrow: pct }} className={cn("h-2 basis-0 rounded-full", memberBar[id])} />
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-3.5 gap-y-1" aria-label="Agreed split">
          {Object.entries(splitShares).map(([id, pct]) => (
            <li key={id} className="flex items-center gap-1.5 text-caption">
              <span className={cn("size-2 rounded-full", memberBar[id])} aria-hidden />
              {memberById(id)?.name} {pct}%
            </li>
          ))}
        </ul>
        {debtor && (
          <div className="flex items-center gap-2.5 rounded-[14px] bg-white/12 py-1.5 pr-1.5 pl-3">
            <Avatar initials={debtor.initials} tone={debtor.tone} size={30} label={debtor.name} />
            <p className="flex-1 text-small">
              {debtor.name} owes {formatNaira(-debt!)}
            </p>
            <Link href="/money/settle" className="rounded-[10px] bg-surface px-3 py-[7px] text-caption text-primary">
              Settle up
            </Link>
          </div>
        )}
      </section>

      <div className="mt-1 flex items-center justify-between">
        <h2 className="text-h2">Recent expenses</h2>
        <button className="text-small text-primary">Export</button>
      </div>
      <Card className="py-0.5">
        <ul>
          {expenses.map((e) => (
            <ExpenseRow key={e.id} expense={e} />
          ))}
        </ul>
      </Card>

      {/* Floating "Add expense" button, sits just above the bottom nav */}
      <div className="sticky bottom-[100px] z-20 mt-auto flex justify-end">
        <Link
          href="/expenses/new"
          className="inline-flex items-center gap-2 rounded-full bg-accent py-3.5 pr-5 pl-4 text-[15px] font-bold text-inverse shadow-[0_8px_20px_rgba(242,118,90,0.35)]"
        >
          <Plus className="size-5" aria-hidden />
          Add expense
        </Link>
      </div>
    </main>
  );
}

function ExpenseRow({ expense: e }: { expense: Expense }) {
  const Icon = categoryIcon[e.category];
  const who = memberById(e.loggedBy);
  const verb = e.paidBy === e.loggedBy && who?.role !== "helper" ? "Paid by" : "Logged by";
  return (
    <li className="flex items-center gap-3 border-b border-line py-[11px] last:border-b-0">
      <IconTile className="bg-subtle text-muted">
        <Icon className="size-[18px]" aria-hidden />
      </IconTile>
      <div className="min-w-0 flex-1">
        <p className="text-body-strong">{e.title}</p>
        <p className="text-caption text-muted">
          {verb} {who?.name} · {e.date}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <p className="text-body-strong">{formatNaira(e.amount)}</p>
        {e.hasReceipt ? (
          <Badge status="done">Receipt</Badge>
        ) : (
          <Badge status="pending">No receipt</Badge>
        )}
      </div>
    </li>
  );
}
