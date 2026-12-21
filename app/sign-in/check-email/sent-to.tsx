"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function SentTo() {
  const email = useSearchParams().get("email") || "your email";
  return <span className="text-body-strong text-ink">{email}</span>;
}

/** "Resend link" with a 45-second cooldown so people don't flood their inbox. */
export function ResendLink() {
  const [wait, setWait] = useState(45);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  return (
    <button
      type="button"
      disabled={wait > 0}
      // Phase 2: call signInWithOtp again.
      onClick={() => setWait(45)}
      className="py-3 text-center text-[15px] font-bold text-primary disabled:text-muted"
    >
      {wait > 0 ? `Resend link in 0:${String(wait).padStart(2, "0")}` : "Resend link"}
    </button>
  );
}
