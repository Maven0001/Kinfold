import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** White surface card with the standard border and radius. */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-card border border-line bg-surface p-4", className)} {...props} />;
}

/** Square tile holding an icon (used in lists and alerts). */
export function IconTile({
  className,
  size = 40,
  ...props
}: ComponentProps<"span"> & { size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className={cn("inline-flex shrink-0 items-center justify-center rounded-xl", className)}
      {...props}
    />
  );
}
