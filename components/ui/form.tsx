import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Labelled text input (Figma "field"). */
export function Field({ label, className, id, ...input }: ComponentProps<"input"> & { label: string }) {
  const inputId = id ?? `f-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <label htmlFor={inputId} className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <span className="text-small text-ink">{label}</span>
      <input
        id={inputId}
        className="w-full rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 py-[13px] text-body text-ink placeholder:text-muted focus:border-primary focus:outline-none"
        {...input}
      />
    </label>
  );
}

/** Multi-line text box. */
export function TextArea({ label, ...rest }: ComponentProps<"textarea"> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-small text-ink">{label}</span>
      <textarea
        rows={3}
        className="w-full resize-none rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 py-3 text-small text-ink placeholder:text-muted focus:border-primary focus:outline-none"
        {...rest}
      />
    </label>
  );
}

/** Selectable pill. Use inside a role="radiogroup" or role="group". */
export function Chip({
  selected,
  icon,
  children,
  multi,
  ...rest
}: Omit<ComponentProps<"button">, "children"> & { selected: boolean; icon?: ReactNode; children: ReactNode; multi?: boolean }) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-2 text-small transition-colors",
        selected ? "border-primary bg-primary text-inverse" : "border-line bg-surface text-ink hover:bg-subtle",
      )}
      {...rest}
    >
      {selected && !icon ? <Check className="size-3.5" aria-hidden /> : icon}
      {children}
    </button>
  );
}

/** Segmented control (Figma "Segmented"). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-[14px] bg-subtle p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            "flex-1 rounded-[10px] py-2 text-small transition-colors",
            o.value === value ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,0.06)]" : "text-muted",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** On/off switch (Figma "Toggle"). */
export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative h-[26px] w-11 shrink-0 rounded-full transition-colors disabled:opacity-50",
        checked ? "bg-primary" : "bg-line",
      )}
    >
      <span
        aria-hidden
        className={cn("absolute top-[3px] left-[3px] size-5 rounded-full bg-surface shadow-sm transition-transform", checked && "translate-x-[18px]")}
      />
    </button>
  );
}

/** Small uppercase heading above a group of fields or a list. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className="text-overline text-muted">{children}</h2>;
}

/** Tappable list row: icon or avatar, title, hint, then a value, control or chevron. */
export function ListRow({
  href,
  lead,
  title,
  hint,
  value,
  trailing,
  danger,
  onClick,
}: {
  href?: string;
  lead?: ReactNode;
  title: string;
  hint?: string;
  value?: string;
  trailing?: ReactNode;
  danger?: boolean;
  onClick?: () => void;
}) {
  const body = (
    <>
      {lead}
      <span className="min-w-0 flex-1">
        <span className={cn("block text-body-strong", danger && "text-danger")}>{title}</span>
        {hint && <span className="block text-caption text-muted">{hint}</span>}
      </span>
      {value && <span className="text-small text-muted">{value}</span>}
      {trailing ?? (href || onClick ? <ChevronRight className="size-[18px] shrink-0 text-muted" aria-hidden /> : null)}
    </>
  );
  const cls = "flex w-full items-center gap-3 py-3 text-left";
  return (
    <li className="border-b border-line last:border-b-0">
      {href ? (
        <Link href={href} className={cls}>
          {body}
        </Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={cls}>
          {body}
        </button>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </li>
  );
}

/** Dashed "add something" box, e.g. a photo upload. */
export function DashedAction({ icon, title, hint, onClick }: { icon: ReactNode; title: string; hint?: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-line p-3.5 text-left"
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-body-strong">{title}</span>
        {hint && <span className="block text-caption text-muted">{hint}</span>}
      </span>
    </button>
  );
}

/** Top bar for multi-step flows: back button, progress bar, "1/3". */
export function FlowHeader({ step, total, backHref }: { step: number; total: number; backHref: string }) {
  return (
    <div className="flex items-center gap-3">
      <BackButton href={backHref} />
      <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label="Setup progress">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < step ? "bg-primary" : "bg-line")} />
        ))}
      </div>
      <span className="text-caption text-muted">
        {step}/{total}
      </span>
    </div>
  );
}

/** Centered title with a back (or close) button on the left, optional action on the right. */
export function TitleBar({ title, backHref, close, action }: { title: string; backHref: string; close?: boolean; action?: ReactNode }) {
  return (
    <div className="grid grid-cols-[40px_1fr_40px] items-center gap-2">
      <BackButton href={backHref} close={close} />
      <h1 className="text-center text-h2">{title}</h1>
      <div className="flex justify-end">{action}</div>
    </div>
  );
}

export function BackButton({ href, close }: { href: string; close?: boolean }) {
  const Icon = close ? X : ChevronLeft;
  return (
    <Link
      href={href}
      aria-label={close ? "Close" : "Back"}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink"
    >
      <Icon className="size-5" />
    </Link>
  );
}
