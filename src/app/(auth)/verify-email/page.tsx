"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { AuthCard } from "@/components/forms/auth-card";
import { Button } from "@/components/ui/button";
import { sleep } from "@/lib/utils";

export default function VerifyEmailPage() {
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  async function handleResend() {
    setResending(true);
    await sleep(700);
    setResending(false);
    setResent(true);
    setTimeout(() => setResent(false), 4000);
  }

  return (
    <AuthCard title="Verify your email">
      <div className="flex flex-col items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
          <MailCheck className="size-7" />
        </div>
        <p className="mt-5 text-sm text-text-muted">
          We&apos;ve sent a verification link to your email address. Click the
          link to activate your Zera Bank account.
        </p>

        <Button
          className="mt-6 w-full"
          loading={resending}
          onClick={handleResend}
          variant="outline"
        >
          Resend verification email
        </Button>
        {resent && (
          <p className="mt-2 text-xs font-medium text-success">
            Verification email sent again.
          </p>
        )}

        <Link
          href="/login"
          className="mt-6 text-sm font-semibold text-secondary hover:underline"
        >
          Back to sign in
        </Link>
      </div>
    </AuthCard>
  );
}
