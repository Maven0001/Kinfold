/**
 * Mock data for Phase 1. The shapes follow the planned database tables
 * (parents, members, schedules/checkins, ...) so swapping in Supabase later
 * means replacing these exports with queries, not rewriting the screens.
 */
import type { AvatarTone } from "@/components/ui/avatar";

export type CheckinStatus = "taken" | "pending" | "missed" | "help";

export type Member = {
  id: string;
  name: string;
  initials: string;
  role: "admin" | "family" | "helper";
  city: string;
  tone: AvatarTone;
};

export type Parent = {
  id: string;
  name: string;
  displayName: string;
  initials: string;
  age: number;
  city: string;
  timezone: string;
};

export type ScheduleItem = {
  id: string;
  kind: "medication" | "reading";
  title: string;
  detail: string;
  localTime: string; // "08:00" in the parent's timezone
  status: CheckinStatus;
  confirmedAt?: string;
};

export type Alert = {
  id: string;
  title: string;
  body: string;
};

export type Appointment = {
  id: string;
  title: string;
  when: string;
  where: string;
  escortId: string;
};

export const currentUser = { id: "m-tunde", firstName: "Tunde", timezone: "Europe/London" };

export const members: Member[] = [
  { id: "m-tunde", name: "Tunde", initials: "TA", role: "admin", city: "London", tone: "accent" },
  { id: "m-kemi", name: "Kemi", initials: "KA", role: "family", city: "Ibadan", tone: "success" },
  { id: "m-dayo", name: "Dayo", initials: "DA", role: "family", city: "Lagos", tone: "warning" },
  { id: "m-bisi", name: "Mrs Bisi", initials: "MB", role: "helper", city: "Ibadan", tone: "neutral" },
];

export const parent: Parent = {
  id: "p-mama",
  name: "Folake Adebayo",
  displayName: "Mama Adebayo",
  initials: "MA",
  age: 74,
  city: "Ibadan",
  timezone: "Africa/Lagos",
};

export const todaySchedule: ScheduleItem[] = [
  { id: "s1", kind: "medication", title: "Amlodipine 5 mg", detail: "1 tablet", localTime: "08:00", status: "taken", confirmedAt: "08:05" },
  { id: "s2", kind: "medication", title: "Metformin 500 mg", detail: "with lunch", localTime: "13:00", status: "pending" },
  { id: "s3", kind: "reading", title: "BP reading", detail: "helper records", localTime: "18:00", status: "pending" },
];

export const lastCheckin = { time: "08:05", channel: "WhatsApp" };

export const alerts: Alert[] = [
  { id: "a1", title: "Missed: evening BP reading yesterday", body: "Mrs Bisi (helper) is at home today." },
];

export const nextAppointment: Appointment = {
  id: "ap1",
  title: "Clinic visit",
  when: "Thu 10:00 AM",
  where: "UCH Ibadan",
  escortId: "m-kemi",
};

export function memberById(id: string) {
  return members.find((m) => m.id === id);
}

/* ---------- Medications (screen 03) ---------- */

export type Medication = {
  id: string;
  name: string;
  dose: string;
  purpose: string;
  times: string[]; // parent-local "HH:MM"
  pillsLeft: number;
  dailyDoses: number;
  refillBy?: string;
};

export const medications: Medication[] = [
  { id: "med1", name: "Amlodipine", dose: "5 mg · 1 white tablet", purpose: "Blood pressure", times: ["08:00"], pillsLeft: 28, dailyDoses: 1 },
  { id: "med2", name: "Metformin", dose: "500 mg · with food", purpose: "Type 2 diabetes", times: ["13:00", "20:00"], pillsLeft: 8, dailyDoses: 2, refillBy: "Fri" },
  { id: "med3", name: "Atorvastatin", dose: "20 mg · at bedtime", purpose: "Cholesterol", times: ["21:30"], pillsLeft: 41, dailyDoses: 1 },
];

/** Last 7 days of check-ins, Monday first. `null` = day not reached yet. */
export const weekAdherence: { day: string; taken: number; due: number | null }[] = [
  { day: "M", taken: 4, due: 4 },
  { day: "T", taken: 4, due: 4 },
  { day: "W", taken: 3, due: 4 },
  { day: "T", taken: 4, due: 4 },
  { day: "F", taken: 4, due: 4 },
  { day: "S", taken: 2, due: 4 },
  { day: "S", taken: 0, due: null },
];
export const lastWeekAdherencePct = 86;

/* ---------- Money (screen 05) ---------- */

export type ExpenseCategory = "medicine" | "clinic" | "caregiver" | "groceries" | "transport";

export type Expense = {
  id: string;
  title: string;
  category: ExpenseCategory;
  amount: number; // whole naira
  /** Who the money came from. The helper's float is funded by `fundedBy`. */
  paidBy: string;
  loggedBy: string;
  date: string; // "12 Dec"
  hasReceipt: boolean;
};

/** Mrs Bisi spends from a cash float that Tunde tops up. */
export const helperFloatFundedBy = "m-tunde";

/** How the family agreed to split costs (must add up to 100). */
export const splitShares: Record<string, number> = { "m-tunde": 50, "m-kemi": 30, "m-dayo": 20 };

export const expenses: Expense[] = [
  { id: "e1", title: "Pharmacy · 2 medicines", category: "medicine", amount: 24_800, paidBy: "m-bisi", loggedBy: "m-bisi", date: "12 Dec", hasReceipt: true },
  { id: "e2", title: "Clinic consultation", category: "clinic", amount: 15_000, paidBy: "m-kemi", loggedBy: "m-kemi", date: "10 Dec", hasReceipt: true },
  { id: "e3", title: "Groceries", category: "groceries", amount: 26_700, paidBy: "m-bisi", loggedBy: "m-bisi", date: "9 Dec", hasReceipt: false },
  { id: "e4", title: "Caregiver salary", category: "caregiver", amount: 120_000, paidBy: "m-tunde", loggedBy: "m-tunde", date: "1 Dec", hasReceipt: true },
];

/** Transfers between family members to settle up (from -> to). */
export const settlements: { from: string; to: string; amount: number }[] = [
  { from: "m-dayo", to: "m-tunde", amount: 25_000 },
  { from: "m-kemi", to: "m-tunde", amount: 30_000 },
];

/* ---------- Family (screen 08) ---------- */

/** Care tasks completed this month, per member. */
export const tasksThisMonth: Record<string, number> = { "m-tunde": 14, "m-kemi": 22, "m-dayo": 3 };

export const parentChannel = "WhatsApp";
