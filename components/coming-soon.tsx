import type { LucideIcon } from "lucide-react";

/** Placeholder for tabs whose screens are designed in Figma but not built yet. */
export function ComingSoon({ title, icon: Icon, figmaScreen }: { title: string; icon: LucideIcon; figmaScreen: string }) {
  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-6">
      <h1 className="text-h1">{title}</h1>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[28px] bg-primary-tint p-8 text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-surface text-primary">
          <Icon className="size-7" aria-hidden />
        </span>
        <p className="text-h2">Coming next</p>
        <p className="text-small text-muted">Designed in Figma as screen {figmaScreen}. Not built yet.</p>
      </div>
    </main>
  );
}
