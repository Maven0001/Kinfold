import Link from "next/link";
import type { ReactNode } from "react";

/** Tab page header: small context line, big title, optional action on the right. */
export function PageHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <div>
        {eyebrow && <p className="text-small text-muted">{eyebrow}</p>}
        <h1 className="text-h1">{title}</h1>
      </div>
      {action}
    </header>
  );
}

/** Round 40px icon button with a border. Pass `href` to render a link. */
export function IconButton({ label, children, filled, href }: { label: string; children: ReactNode; filled?: boolean; href?: string }) {
  const cls = filled
    ? "inline-flex size-10 items-center justify-center rounded-full bg-primary text-inverse"
    : "inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink";
  if (href) {
    return (
      <Link href={href} aria-label={label} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button aria-label={label} className={cls}>
      {children}
    </button>
  );
}
