"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Share and Print buttons for the emergency card (browser-only APIs). */
export function CardActions() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Emergency health card", url });
      } catch {
        // User closed the share sheet.
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex gap-2.5 print:hidden">
      <Button variant="secondary" className="flex-1" onClick={share}>
        {copied ? "Link copied" : "Share link"}
      </Button>
      <Button className="flex-1" onClick={() => window.print()}>
        Print card
      </Button>
    </div>
  );
}
