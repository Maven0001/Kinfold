import type { Expense } from "@/lib/mock";

const ngn = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

/** 186500 -> "₦186,500" */
export function formatNaira(amount: number) {
  return ngn.format(amount);
}

/**
 * Net balance per member: what they paid (plus settlements sent) minus their
 * agreed share of the total. Positive = the family owes them; negative = they owe.
 */
export function balances(
  expenses: Expense[],
  shares: Record<string, number>,
  opts: { helperId: string; helperFundedBy: string; settlements: { from: string; to: string; amount: number }[] },
) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const result: Record<string, number> = {};
  for (const [id, pct] of Object.entries(shares)) result[id] = -Math.round((total * pct) / 100);

  for (const e of expenses) {
    const payer = e.paidBy === opts.helperId ? opts.helperFundedBy : e.paidBy;
    result[payer] = (result[payer] ?? 0) + e.amount;
  }
  for (const s of opts.settlements) {
    result[s.from] = (result[s.from] ?? 0) + s.amount;
    result[s.to] = (result[s.to] ?? 0) - s.amount;
  }
  return { total, byMember: result };
}
