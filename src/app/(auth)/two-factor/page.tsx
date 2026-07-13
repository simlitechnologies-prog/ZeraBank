"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { AuthCard } from "@/components/forms/auth-card";
import { Button } from "@/components/ui/button";
import { sleep } from "@/lib/utils";

export default function TwoFactorPage() {
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function handleChange(index: number, value: string) {
    if (!/^[0-9]?$/.test(value)) return;
    const next = [...code];
    next[index] = value;
    setCode(next);
    if (value && index < 5) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  async function handleVerify() {
    setSubmitting(true);
    setError(null);
    await sleep(800);
    if (code.join("").length < 6) {
      setError("Please enter the complete 6-digit code.");
      setSubmitting(false);
      return;
    }
    window.location.href = "/dashboard";
  }

  return (
    <AuthCard
      title="Two-factor verification"
      description="Enter the 6-digit code we sent to your registered device."
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 rounded-[var(--radius-md)] bg-secondary/5 px-4 py-3 text-sm text-secondary">
          <ShieldCheck className="size-4 shrink-0" />
          This extra step keeps your account secure.
        </div>

        <div className="flex justify-between gap-2">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              maxLength={1}
              inputMode="numeric"
              className="h-14 w-12 rounded-[var(--radius-md)] border border-[var(--color-border)] text-center text-xl font-bold text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
          ))}
        </div>
        {error && <p className="text-center text-sm font-medium text-danger">{error}</p>}

        <Button size="lg" loading={submitting} onClick={handleVerify}>
          Verify and Continue
        </Button>

        <p className="text-center text-sm text-text-muted">
          Didn&apos;t get a code?{" "}
          <button type="button" className="font-semibold text-secondary hover:underline">
            Resend code
          </button>
        </p>

        <Link href="/login" className="text-center text-sm text-text-subtle hover:underline">
          Back to sign in
        </Link>
      </div>
    </AuthCard>
  );
}
