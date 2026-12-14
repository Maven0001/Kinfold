"use client";

import { useRef, useState } from "react";
import { Camera, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextArea } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import type { HelperTask } from "@/lib/mock";
import { formatNaira } from "@/lib/money";

/** Interactive checklist for the helper. Phase 2: each change posts to the server. */
export function HelperTasks({ initialTasks, familyNames }: { initialTasks: HelperTask[]; familyNames: string[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [bp, setBp] = useState({ sys: "", dia: "" });
  const [receipt, setReceipt] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const toggle = (id: string) => setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  if (sent) {
    return (
      <Card className="flex flex-col items-center gap-2 py-8 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-success-tint text-success">
          <Check className="size-7" aria-hidden />
        </span>
        <p className="text-h2">Update sent</p>
        <p className="text-small text-muted">{formatList(familyNames)} can see it now. Thank you!</p>
      </Card>
    );
  }

  return (
    <>
      <Card className="py-1">
        <ul>
          {tasks.map((t) => (
            <li key={t.id} className="flex gap-3 border-b border-line py-3 last:border-b-0">
              <button
                type="button"
                role="checkbox"
                aria-checked={t.done}
                aria-label={t.title}
                onClick={() => toggle(t.id)}
                className={cn(
                  "inline-flex size-[26px] shrink-0 items-center justify-center rounded-lg",
                  t.done ? "bg-success text-inverse" : "border-2 border-line bg-surface",
                )}
              >
                {t.done && <Check className="size-4" />}
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <p className={cn("text-body-strong", t.done && "text-muted line-through")}>{t.title}</p>
                <p className="text-caption text-muted">
                  {t.done && t.doneAt ? `Done at ${t.doneAt}` : t.budget ? `Budget ${formatNaira(t.budget)} · ${t.hint.toLowerCase()}` : t.hint}
                </p>

                {t.kind === "bp-reading" && !t.done && (
                  <div className="flex gap-2">
                    {(["sys", "dia"] as const).map((k) => (
                      <input
                        key={k}
                        inputMode="numeric"
                        aria-label={k === "sys" ? "Top number (SYS)" : "Bottom number (DIA)"}
                        placeholder={k === "sys" ? "Top (SYS)" : "Bottom (DIA)"}
                        value={bp[k]}
                        onChange={(e) => setBp({ ...bp, [k]: e.target.value.replace(/\D/g, "").slice(0, 3) })}
                        className="min-w-0 flex-1 rounded-xl border-[1.5px] border-line bg-canvas px-3 py-[11px] text-small placeholder:text-muted focus:border-primary focus:outline-none"
                      />
                    ))}
                  </div>
                )}

                {t.kind === "purchase" && !t.done && (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInput.current?.click()}
                      className="flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed border-primary bg-primary-tint py-[11px] text-small text-primary"
                    >
                      <Camera className="size-[18px]" aria-hidden />
                      {receipt ? `Receipt: ${receipt}` : "Upload receipt photo"}
                    </button>
                    <input
                      ref={fileInput}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => setReceipt(e.target.files?.[0]?.name ?? null)}
                    />
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <TextArea label="Note for the family (optional)" placeholder="e.g. Mama ate well and walked in the compound." />

      <Button block onClick={() => setSent(true)}>
        Send update to family
      </Button>
      <p className="text-center text-caption text-muted">{formatList(familyNames)} will be notified</p>
    </>
  );
}

function formatList(names: string[]) {
  return new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(names);
}
