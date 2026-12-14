import { cn } from "@/lib/cn";

export type BadgeStatus = "done" | "missed" | "pending" | "info";

const styles: Record<BadgeStatus, { pill: string; dot: string }> = {
  done: { pill: "bg-success-tint text-success", dot: "bg-success" },
  missed: { pill: "bg-danger-tint text-danger", dot: "bg-danger" },
  pending: { pill: "bg-warning-tint text-warning", dot: "bg-warning" },
  info: { pill: "bg-primary-tint text-primary", dot: "bg-primary" },
};

/** Status pill from the Figma "Badge" component. */
export function Badge({ status, children, className }: { status: BadgeStatus; children: React.ReactNode; className?: string }) {
  const s = styles[status];
  return (
    <span className={cn("inline-flex shrink-0 items-center whitespace-nowrap gap-1.5 rounded-full px-2.5 py-1 text-caption", s.pill, className)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", s.dot)} />
      {children}
    </span>
  );
}
