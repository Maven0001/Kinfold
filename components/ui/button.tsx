import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-inverse hover:bg-primary/90",
  secondary: "bg-surface text-primary border-[1.5px] border-line hover:bg-subtle",
  accent: "bg-accent text-inverse hover:bg-accent/90",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[14px] px-5 py-[15px] text-[15px] leading-5 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50";

type CommonProps = { variant?: Variant; block?: boolean; children: ReactNode; className?: string };

/** Button from the Figma "Button" component (Primary / Secondary / Accent). Pass `href` to render a link. */
export function Button({
  variant = "primary",
  block,
  className,
  children,
  href,
  ...rest
}: CommonProps & ({ href: string } | ({ href?: undefined } & ComponentProps<"button">))) {
  const classes = cn(base, variants[variant], block && "w-full", className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
