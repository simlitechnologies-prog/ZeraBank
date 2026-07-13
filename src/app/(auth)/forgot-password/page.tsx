"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { AuthCard } from "@/components/forms/auth-card";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { sleep } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});
type Values = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Values) {
    setSubmitting(true);
    await sleep(800);
    setEmail(values.email);
    setSent(true);
    setSubmitting(false);
  }

  if (sent) {
    return (
      <AuthCard title="Check your email">
        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
            <CheckCircle2 className="size-7" />
          </div>
          <p className="mt-5 text-sm text-text-muted">
            We&apos;ve sent password reset instructions to <span className="font-semibold text-primary">{email}</span>.
            The link expires in 30 minutes.
          </p>
          <Link href="/login" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
            <ArrowLeft className="size-4" /> Back to sign in
          </Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Forgot your password?" description="Enter your email and we'll send you a link to reset it.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <FormField label="Email address" htmlFor="email" error={errors.email?.message}>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input id="email" type="email" placeholder="you@example.com" className="pl-10" {...register("email")} />
          </div>
        </FormField>
        <Button type="submit" size="lg" loading={submitting}>
          Send Reset Link
        </Button>
        <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm font-semibold text-secondary hover:underline">
          <ArrowLeft className="size-4" /> Back to sign in
        </Link>
      </form>
    </AuthCard>
  );
}
