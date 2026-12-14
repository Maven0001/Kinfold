"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Pill, Wallet, Users } from "lucide-react";
import { cn } from "@/lib/cn";

const tabs = [
  { href: "/today", label: "Today", icon: House },
  { href: "/meds", label: "Meds", icon: Pill },
  { href: "/money", label: "Money", icon: Wallet },
  { href: "/family", label: "Family", icon: Users },
] as const;

/** Bottom tab bar from the Figma "Bottom Nav" component. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 grid grid-cols-4 border-t border-line bg-surface pt-2.5 pb-[max(24px,env(safe-area-inset-bottom))]"
    >
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn("flex flex-col items-center gap-1 text-caption", active ? "text-primary" : "text-muted")}
          >
            <Icon className="size-6" strokeWidth={2} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
