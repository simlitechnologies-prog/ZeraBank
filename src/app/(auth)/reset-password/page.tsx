"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, CheckCircle2 } from "lucide-react";
import { AuthCard } from "@/components/forms/auth-card";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { sleep } from "@/lib/utils";

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
type Values = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    setSubmitting(true);
    await sleep(900);
    setDone(true);
    setSubmitting(false);
  }

  if (done) {
    return (
      <AuthCard title="Password updated">
        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
            <CheckCircle2 className="size-7" />
          </div>
          <p className="mt-5 text-sm text-text-muted">
            Your password has been reset. You can now sign in with your new password.
          </p>
          <Button className="mt-6" asChild>
            <a href="/login">Sign In</a>
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Set a new password" description="Choose a strong password you haven't used before.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <FormField label="New password" htmlFor="password" error={errors.password?.message}>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input id="password" type="password" placeholder="••••••••" className="pl-10" {...register("password")} />
          </div>
        </FormField>
        <FormField label="Confirm new password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
          <Input id="confirmPassword" type="password" placeholder="••••••••" {...register("confirmPassword")} />
        </FormField>
        <Button type="submit" size="lg" loading={submitting}>
          Reset Password
        </Button>
      </form>
    </AuthCard>
  );
}
