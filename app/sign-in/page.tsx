"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { HeartPulse, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

/** 14 · Sign in (magic link) */
export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  return (
    <main className="flex flex-1 flex-col gap-5 px-5 pt-8 pb-8">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-11 items-center justify-center rounded-[14px] bg-primary text-inverse">
          <HeartPulse className="size-[22px]" aria-hidden />
        </span>
        <span className="text-h2">Kinfold</span>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-display">Care for Mama, together.</h1>
        <p className="text-body text-muted">Sign in with your email. We’ll send you a link, so there’s no password to remember.</p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          // Phase 2: supabase.auth.signInWithOtp({ email }) sends the magic link.
          router.push(`/sign-in/check-email?email=${encodeURIComponent(email)}`);
        }}
      >
        <label className="flex flex-col gap-1.5" htmlFor="email">
          <span className="text-small">Email</span>
          <span className="flex items-center gap-2.5 rounded-[14px] border-[1.5px] border-line bg-surface px-3.5 focus-within:border-primary">
            <Mail className="size-[18px] text-muted" aria-hidden />
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 bg-transparent py-[13px] text-body placeholder:text-muted focus:outline-none"
            />
          </span>
        </label>
        <Button type="submit" block>
          Email me a sign-in link
        </Button>
      </form>

      <div className="flex items-center gap-3" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        <span className="text-caption text-muted">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      {/* Phase 2: supabase.auth.signInWithOAuth({ provider: "google" }) */}
      <Button variant="secondary" block href="/onboarding/parent">
        Continue with Google
      </Button>

      <div className="mt-auto flex flex-col gap-3">
        <p className="flex items-start gap-2.5 rounded-2xl bg-primary-tint p-3.5 text-small text-primary">
          <ShieldCheck className="size-[18px] shrink-0" aria-hidden />
          Mama’s health details are only visible to family you invite.
        </p>
        <p className="text-center text-caption text-muted">By continuing you agree to the Terms and Privacy Policy.</p>
      </div>
    </main>
  );
}
