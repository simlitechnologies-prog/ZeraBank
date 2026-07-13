"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { sleep } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(3, "Enter a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type Values = z.infer<typeof schema>;

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    setSubmitting(true);
    await sleep(900);
    setSubmitting(false);
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We're here to help"
        description="Reach out and our team will respond within one business day."
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-3 lg:px-8">
          <div className="space-y-6">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "support@Zera Bank.example.com",
              },
              { icon: Phone, label: "Phone", value: "+233 30 000 0000" },
              { icon: MapPin, label: "Headquarters", value: "Accra, Ghana" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <c.icon className="size-4" />
                </div>
                <div>
                  <p className="text-xs text-text-subtle">{c.label}</p>
                  <p className="font-semibold text-primary">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            {sent ? (
              <div className="flex flex-col items-center rounded-[var(--radius-lg)] border border-[var(--color-border)] p-10 text-center">
                <CheckCircle2 className="size-10 text-success" />
                <h3 className="mt-4 text-lg font-bold text-primary">
                  Message sent
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  Thanks for reaching out — we&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    label="Full name"
                    htmlFor="name"
                    error={errors.name?.message}
                  >
                    <Input
                      id="name"
                      placeholder="Your name"
                      {...register("name")}
                    />
                  </FormField>
                  <FormField
                    label="Email address"
                    htmlFor="email"
                    error={errors.email?.message}
                  >
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                  </FormField>
                </div>
                <FormField
                  label="Subject"
                  htmlFor="subject"
                  error={errors.subject?.message}
                >
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    {...register("subject")}
                  />
                </FormField>
                <FormField
                  label="Message"
                  htmlFor="message"
                  error={errors.message?.message}
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us more..."
                    className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-3.5 py-2.5 text-sm text-primary placeholder:text-text-subtle focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    {...register("message")}
                  />
                </FormField>
                <Button type="submit" size="lg" loading={submitting}>
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
