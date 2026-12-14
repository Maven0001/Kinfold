import { cn } from "@/lib/cn";

export type AvatarTone = "accent" | "success" | "warning" | "primary" | "neutral";

const tones: Record<AvatarTone, string> = {
  accent: "bg-accent-tint text-accent",
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning",
  primary: "bg-primary text-inverse",
  neutral: "bg-subtle text-muted",
};

/** Round avatar with initials, from the Figma "Avatar" component. */
export function Avatar({
  initials,
  tone = "accent",
  size = 40,
  className,
  label,
}: {
  initials: string;
  tone?: AvatarTone;
  size?: number;
  className?: string;
  /** Accessible name, e.g. the person's full name. */
  label?: string;
}) {
  return (
    <span
      role="img"
      aria-label={label ?? initials}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-semibold", tones[tone], className)}
    >
      {initials}
    </span>
  );
}
