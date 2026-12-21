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
  phone: string;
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

export const currentUser = {
  id: "m-tunde",
  firstName: "Tunde",
  fullName: "Tunde Adebayo",
  email: "tunde@example.com",
  city: "London",
  timezone: "Europe/London",
};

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
  phone: "+234 803 000 0000",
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

/* ---------- Emergency card (screen 06) ---------- */

export type EmergencyCard = {
  slug: string; // unguessable public link id
  parentId: string;
  sex: string;
  dateOfBirth: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  doctor: { name: string; place: string; phone: string };
  isPublic: boolean;
  contacts: { name: string; relation: string; phone: string }[];
};

export const emergencyCards: EmergencyCard[] = [
  {
    slug: "mama-adebayo-7k2f9q",
    parentId: "p-mama",
    sex: "Female",
    dateOfBirth: "1952-03-12",
    bloodType: "O+",
    allergies: ["Penicillin", "Sulfa drugs"],
    conditions: ["Hypertension", "Type 2 diabetes"],
    doctor: { name: "Dr. Okafor", place: "UCH Ibadan", phone: "+234 2 241 0088" },
    isPublic: true,
    contacts: [
      { name: "Kemi", relation: "daughter, Ibadan", phone: "+234 805 111 2222" },
      { name: "Tunde", relation: "son, London", phone: "+44 7700 900000" },
    ],
  },
];

/* ---------- Helper link (screen 07) ---------- */

export type HelperTask = {
  id: string;
  title: string;
  hint: string;
  kind: "simple" | "bp-reading" | "purchase";
  done: boolean;
  doneAt?: string;
  budget?: number;
};

export type HelperLink = {
  token: string; // in production: a signed, expiring token (only its hash is stored)
  helperId: string;
  sentById: string;
  dateLabel: string;
  tasks: HelperTask[];
};

export const helperLinks: HelperLink[] = [
  {
    token: "demo-bisi-12dec",
    helperId: "m-bisi",
    sentById: "m-tunde",
    dateLabel: "Thursday 12 Dec",
    tasks: [
      { id: "t1", title: "Give 1:00 PM Metformin with lunch", hint: "1 tablet with food", kind: "simple", done: true, doneAt: "1:12 PM" },
      { id: "t2", title: "Take BP reading at 6:00 PM", hint: "Enter the numbers from the machine", kind: "bp-reading", done: false },
      { id: "t3", title: "Buy groceries", hint: "Snap the receipt", kind: "purchase", done: false, budget: 25_000 },
    ],
  },
];

/* ---------- Activity feed (screen 12) ---------- */

export type ActivityKind = "checkin" | "task" | "money" | "alert";

export type Activity = {
  id: string;
  kind: ActivityKind;
  actorId?: string; // member who did it; empty for system events
  title: string;
  detail: string;
  day: "Today" | "Yesterday";
  unread: boolean;
};

export const activity: Activity[] = [
  { id: "ac1", kind: "checkin", title: "Mama confirmed her 8:00 AM Amlodipine", detail: "8:05 AM · WhatsApp reply", day: "Today", unread: true },
  { id: "ac2", kind: "task", actorId: "m-bisi", title: "Mrs Bisi gave the 1:00 PM Metformin", detail: "1:12 PM · helper link", day: "Today", unread: true },
  { id: "ac3", kind: "task", actorId: "m-kemi", title: "Kemi booked the clinic visit for Thursday", detail: "11:30 AM", day: "Today", unread: false },
  { id: "ac4", kind: "alert", title: "No reply to the 6:00 PM BP reminder", detail: "Auto-call at 7:00 PM unanswered · family alerted", day: "Yesterday", unread: false },
  { id: "ac5", kind: "money", actorId: "m-bisi", title: "Mrs Bisi logged groceries · ₦26,700", detail: "Split by family %", day: "Yesterday", unread: false },
  { id: "ac6", kind: "money", actorId: "m-dayo", title: "Dayo paid ₦25,000 to Tunde", detail: "Settling up for December", day: "Yesterday", unread: false },
];

/* ---------- Onboarding (screens 09–10) ---------- */

export const reminderLanguages = ["English", "Yorùbá", "Pidgin", "Hausa", "Igbo"] as const;

/** Approximate NGN -> GBP rate, for display only. A real build fetches a daily rate. */
export const ngnToGbp = 1 / 2020;

/* ---------- Invites (screens 15–16) ---------- */

export type InviteRole = "carer" | "updates" | "helper";

export type Invite = {
  token: string; // in production: random, single-use, stored hashed
  invitedById: string;
  name: string;
  initials: string;
  role: InviteRole;
  sentLabel: string;
  expiresInDays: number;
};

/** Open invites. The first is the demo link Kemi opens on screen 15. */
export const invites: Invite[] = [
  { token: "join-adebayo-7k2f", invitedById: "m-tunde", name: "Kemi Adebayo", initials: "KA", role: "carer", sentLabel: "Today", expiresInDays: 6 },
  { token: "join-adebayo-q81m", invitedById: "m-tunde", name: "Aunty Funmi", initials: "AF", role: "updates", sentLabel: "2 days ago", expiresInDays: 5 },
];

export const familyInviteLink = "kinfold.app/join/adebayo-7k2f";

/* ---------- Helper setup (screen 18) ---------- */

export const helperSchedule = { helperId: "m-bisi", days: "Mon–Sat", hours: "10 AM – 4 PM", linkActive: true };
export const helperFloat = { amount: 40_000, left: 14_000, fundedById: "m-tunde" };

/* ---------- Alert detail (screen 19) ---------- */

export type AlertStep = { time: string; text: string; tone: "neutral" | "warning" | "danger" };

export type AlertDetail = {
  id: string; // matches `alerts[].id`
  title: string;
  subject: string;
  day: string;
  steps: AlertStep[];
};

export const alertDetails: AlertDetail[] = [
  {
    id: "a1",
    title: "Mama’s 6:00 PM BP reading wasn’t done",
    subject: "Evening blood pressure check · yesterday",
    day: "Yesterday",
    steps: [
      { time: "18:00", text: "Reminder sent on WhatsApp", tone: "neutral" },
      { time: "18:30", text: "Second reminder · no reply", tone: "neutral" },
      { time: "19:00", text: "Automatic call · not answered", tone: "warning" },
      { time: "20:00", text: "Kemi and Tunde alerted", tone: "danger" },
    ],
  },
];

/* ---------- Settings (screen 22) ---------- */

export const reminderSettings = {
  channel: "WhatsApp",
  language: "Yorùbá",
  quietHours: "10 PM – 6 AM",
  escalation: "30m · 1h · 2h",
};

export const notificationPrefs = [
  { id: "missed", title: "Missed medicine", hint: "Always on, so no alert gets missed", on: true, locked: true },
  { id: "summary", title: "Daily summary", hint: "9:00 PM, your time", on: true },
  { id: "money", title: "Money updates", hint: "New expenses and settle-ups", on: false },
  { id: "helper", title: "Helper updates", hint: "When Mrs Bisi sends a report", on: true },
];
