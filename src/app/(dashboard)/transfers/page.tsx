"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Download, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/components/forms/form-field";
import { mockAccounts } from "@/data/mock-accounts";
import { mockBeneficiaries } from "@/data/mock-beneficiaries";
import { formatCurrency, generateReference, sleep } from "@/lib/utils";

const schema = z.object({
  fromAccountId: z.string().min(1),
  toType: z.enum(["own", "beneficiary"]),
  toAccountId: z.string().optional(),
  beneficiaryId: z.string().optional(),
  amount: z.string().refine((v) => Number(v) > 0, "Enter an amount greater than 0"),
  note: z.string().optional(),
  schedule: z.enum(["now", "scheduled", "recurring"]),
});
type Values = z.infer<typeof schema>;

export default function TransfersPage() {
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{ ref: string; amount: number; to: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { fromAccountId: mockAccounts[0].id, toType: "own", schedule: "now" },
  });

  const toType = watch("toType");

  async function onSubmit(values: Values) {
    setSubmitting(true);
    await sleep(900);
    const toLabel =
      values.toType === "own"
        ? mockAccounts.find((a) => a.id === values.toAccountId)?.name ?? "another account"
        : mockBeneficiaries.find((b) => b.id === values.beneficiaryId)?.name ?? "beneficiary";
    setReceipt({ ref: generateReference("TRF"), amount: Number(values.amount), to: toLabel });
    setSubmitting(false);
  }

  if (receipt) {
    return (
      <div className="mx-auto max-w-md">
        <Card>
          <CardContent className="flex flex-col items-center p-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-success-bg text-success">
              <CheckCircle2 className="size-8" />
            </div>
            <h2 className="mt-5 font-display text-xl font-extrabold text-primary">Transfer Successful</h2>
            <p className="mt-2 font-display text-3xl font-extrabold text-primary">{formatCurrency(receipt.amount)}</p>
            <p className="mt-1 text-sm text-text-muted">sent to {receipt.to}</p>

            <div className="mt-6 w-full space-y-2 rounded-[var(--radius-md)] bg-bg-muted p-4 text-left text-sm">
              <div className="flex justify-between"><span className="text-text-muted">Reference</span><span className="font-semibold text-primary">{receipt.ref}</span></div>
              <div className="flex justify-between"><span className="text-text-muted">Date</span><span className="font-semibold text-primary">{new Date().toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-text-muted">Status</span><span className="font-semibold text-success">Completed</span></div>
            </div>

            <div className="mt-6 flex w-full gap-3">
              <Button variant="outline" className="flex-1">
                <Download className="size-4" /> Download Receipt
              </Button>
              <Button className="flex-1" onClick={() => setReceipt(null)}>
                New Transfer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-primary">Transfers</h1>
        <p className="text-sm text-text-muted">Move money between your accounts or send to a beneficiary.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <FormField label="From account" htmlFor="fromAccountId">
                <select id="fromAccountId" {...register("fromAccountId")} className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                  {mockAccounts.map((a) => (
                    <option key={a.id} value={a.id}>{a.name} — {formatCurrency(a.balance, a.currency)}</option>
                  ))}
                </select>
              </FormField>

              <div>
                <p className="mb-1.5 text-sm font-medium text-primary">Send to</p>
                <div className="flex gap-2">
                  <label className={`flex-1 cursor-pointer rounded-[var(--radius-md)] border px-4 py-2.5 text-center text-sm font-medium ${toType === "own" ? "border-secondary bg-secondary/5 text-secondary" : "border-[var(--color-border)] text-text-muted"}`}>
                    <input type="radio" value="own" className="hidden" {...register("toType")} /> My Accounts
                  </label>
                  <label className={`flex-1 cursor-pointer rounded-[var(--radius-md)] border px-4 py-2.5 text-center text-sm font-medium ${toType === "beneficiary" ? "border-secondary bg-secondary/5 text-secondary" : "border-[var(--color-border)] text-text-muted"}`}>
                    <input type="radio" value="beneficiary" className="hidden" {...register("toType")} /> Beneficiary
                  </label>
                </div>
              </div>

              {toType === "own" ? (
                <FormField label="To account" htmlFor="toAccountId">
                  <select id="toAccountId" {...register("toAccountId")} className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                    {mockAccounts.map((a) => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </FormField>
              ) : (
                <FormField label="Beneficiary" htmlFor="beneficiaryId">
                  <select id="beneficiaryId" {...register("beneficiaryId")} className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                    {mockBeneficiaries.map((b) => (
                      <option key={b.id} value={b.id}>{b.name} — {b.bankName}</option>
                    ))}
                  </select>
                </FormField>
              )}

              <FormField label="Amount" htmlFor="amount" error={errors.amount?.message}>
                <Input id="amount" type="number" step="0.01" placeholder="0.00" {...register("amount")} />
              </FormField>

              <FormField label="Note (optional)" htmlFor="note">
                <Input id="note" placeholder="What's this for?" {...register("note")} />
              </FormField>

              <FormField label="When" htmlFor="schedule">
                <select id="schedule" {...register("schedule")} className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                  <option value="now">Send now</option>
                  <option value="scheduled">Schedule for later</option>
                  <option value="recurring">Make it recurring</option>
                </select>
              </FormField>

              <Button type="submit" size="lg" loading={submitting} className="w-full">
                Review and Send <ArrowRight className="size-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 font-bold text-primary">
              <Repeat className="size-4" /> Quick Transfer
            </h3>
            <p className="mt-1 text-sm text-text-muted">Tap a favorite beneficiary to pre-fill the form.</p>
            <div className="mt-4 space-y-2">
              {mockBeneficiaries.filter((b) => b.isFavorite).map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-[var(--radius-md)] bg-bg-muted p-3">
                  <div>
                    <p className="text-sm font-semibold text-primary">{b.name}</p>
                    <p className="text-xs text-text-subtle">{b.bankName}</p>
                  </div>
                  <Button size="sm" variant="outline">Send</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
