"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { AuthCard } from "@/components/forms/auth-card";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn, sleep } from "@/lib/utils";

const registerSchema = z
  .object({
    firstName: z.string().min(2, "Bitte geben Sie Ihren Vornamen ein"),
    lastName: z.string().min(2, "Bitte geben Sie Ihren Nachnamen ein"),
    email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein"),
    phone: z.string().min(9, "Bitte geben Sie eine gültige Telefonnummer ein"),
    password: z
      .string()
      .min(8, "Das Passwort muss mindestens 8 Zeichen lang sein"),
    confirmPassword: z.string(),
    agreeTerms: z.literal(true, {
      message: "Sie müssen den AGB zustimmen, um fortzufahren",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Die Passwörter stimmen nicht überein",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const strength = getPasswordStrength(password);
  const strengthLabels = ["Schwach", "Mittel", "Gut", "Stark"];
  const strengthColors = ["bg-danger", "bg-warning", "bg-accent", "bg-success"];

  async function onSubmit() {
    setSubmitting(true);
    try {
      // Firebase: await createUserWithEmailAndPassword(auth, values.email, values.password)
      await sleep(1000);
      window.location.href = "/verify-email";
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Konto erstellen"
      description="Eröffnen Sie in weniger als fünf Minuten ein kostenloses Konto bei der Zera Bank."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
        noValidate
      >
        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Vorname"
            htmlFor="firstName"
            error={errors.firstName?.message}
          >
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
              <Input
                id="firstName"
                placeholder="Klaus"
                className="pl-10"
                {...register("firstName")}
              />
            </div>
          </FormField>
          <FormField
            label="Nachname"
            htmlFor="lastName"
            error={errors.lastName?.message}
          >
            <Input
              id="lastName"
              placeholder="Weber"
              {...register("lastName")}
            />
          </FormField>
        </div>

        <FormField
          label="E-Mail-Adresse"
          htmlFor="email"
          error={errors.email?.message}
        >
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input
              id="email"
              type="email"
              placeholder="ihr.name@example.de"
              className="pl-10"
              {...register("email")}
            />
          </div>
        </FormField>

        <FormField
          label="Telefonnummer"
          htmlFor="phone"
          error={errors.phone?.message}
        >
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input
              id="phone"
              type="tel"
              placeholder="+49 30 12345678"
              className="pl-10"
              {...register("phone")}
            />
          </div>
        </FormField>

        <FormField
          label="Passwort"
          htmlFor="password"
          error={errors.password?.message}
        >
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="pl-10 pr-10"
              {...register("password")}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-subtle hover:text-primary"
              aria-label={
                showPassword ? "Passwort ausblenden" : "Passwort anzeigen"
              }
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {password.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 flex-1 rounded-full bg-bg-subtle",
                      i < strength && strengthColors[strength - 1],
                    )}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-text-muted">
                {strengthLabels[Math.max(strength - 1, 0)]} Passwort
              </p>
            </div>
          )}
        </FormField>

        <FormField
          label="Passwort bestätigen"
          htmlFor="confirmPassword"
          error={errors.confirmPassword?.message}
        >
          <Input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            {...register("confirmPassword")}
          />
        </FormField>

        <div>
          <label className="flex items-start gap-2.5 text-sm text-text-muted">
            <input
              type="checkbox"
              className="mt-0.5 size-4 rounded border-[var(--color-border)]"
              {...register("agreeTerms")}
            />
            Ich stimme den{" "}
            <Link
              href="/agb"
              className="font-semibold text-secondary hover:underline"
            >
              AGB
            </Link>{" "}
            und der{" "}
            <Link
              href="/datenschutz"
              className="font-semibold text-secondary hover:underline"
            >
              Datenschutzerklärung
            </Link>{" "}
            der Zera Bank zu
          </label>
          {errors.agreeTerms && (
            <p className="mt-1.5 text-xs font-medium text-danger">
              {errors.agreeTerms.message}
            </p>
          )}
        </div>

        <Button type="submit" size="lg" loading={submitting} className="mt-1">
          Konto erstellen
        </Button>

        <p className="text-center text-sm text-text-muted">
          Bereits ein Konto?{" "}
          <Link
            href="/login"
            className="font-semibold text-secondary hover:underline"
          >
            Anmelden
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
