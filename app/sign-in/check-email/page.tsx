import { Suspense } from "react";
import { Clock, Mail } from "lucide-react";
import Link from "next/link";
import { BackButton } from "@/components/ui/form";
import { ResendLink, SentTo } from "./sent-to";

/** 14b · Check your email */
export default function CheckEmailPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-8">
      <BackButton href="/sign-in" />

      <div className="my-auto flex flex-col items-center gap-3.5 text-center">
        <span className="inline-flex size-24 items-center justify-center rounded-full bg-primary-tint text-primary">
          <Mail className="size-10" aria-hidden />
        </span>
        <h1 className="text-h1">Check your email</h1>
        <p className="text-body text-muted">
          We sent a sign-in link to
          <br />
          <Suspense fallback={<span className="text-body-strong text-ink">your email</span>}>
            <SentTo />
          </Suspense>
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1.5 text-caption text-muted">
          <Clock className="size-3.5" aria-hidden /> The link works for 15 minutes
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {/* Demo only: in Phase 2 the emailed link signs you in and lands here. */}
        <Link href="/onboarding/parent" className="rounded-[14px] bg-primary py-[15px] text-center text-[15px] font-bold text-inverse">
          I’ve clicked the link (demo)
        </Link>
        <ResendLink />
        <Link href="/sign-in" className="py-1 text-center text-small text-primary">
          Wrong email? Use a different one
        </Link>
      </div>
    </main>
  );
}
