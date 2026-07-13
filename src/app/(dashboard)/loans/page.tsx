"use client";

import { useState } from "react";
import { Landmark, Calculator, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { myLoans } from "@/data/mock-loans";
import { formatCurrency, formatDate } from "@/lib/utils";

const STATUS_VARIANT = {
  active: "success",
  pending: "warning",
  approved: "info",
  rejected: "danger",
  completed: "default",
} as const;

export default function LoansPage() {
  const [principal, setPrincipal] = useState(15000);
  const [rate, setRate] = useState(14);
  const [term, setTerm] = useState(36);

  const monthlyRate = rate / 100 / 12;
  const monthlyPayment = monthlyRate === 0 ? principal / term : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
  const totalPayment = monthlyPayment * term;
  const totalInterest = totalPayment - principal;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Loans</h1>
          <p className="text-sm text-text-muted">Track existing loans and apply for new financing.</p>
        </div>
        <Button size="sm">
          <Plus className="size-4" /> Apply for Loan
        </Button>
      </div>

      <div className="space-y-3">
        {myLoans.length === 0 && (
          <Card><CardContent className="p-8 text-center text-sm text-text-muted">You have no loans yet.</CardContent></Card>
        )}
        {myLoans.map((loan) => (
          <Card key={loan.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Landmark className="size-5" />
                </div>
                <div>
                  <p className="font-bold capitalize text-primary">{loan.type} Loan</p>
                  <p className="text-xs text-text-subtle">{formatCurrency(loan.principal)} · {loan.termMonths} months</p>
                </div>
              </div>
              <div className="flex items-center gap-8 text-sm">
                <div>
                  <p className="text-xs text-text-subtle">Remaining Balance</p>
                  <p className="font-semibold text-primary">{formatCurrency(loan.remainingBalance)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-subtle">Monthly Payment</p>
                  <p className="font-semibold text-primary">{formatCurrency(loan.monthlyPayment)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-subtle">Next Payment</p>
                  <p className="font-semibold text-primary">{formatDate(loan.nextPaymentDate)}</p>
                </div>
              </div>
              <Badge variant={STATUS_VARIANT[loan.status]}>{loan.status}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="flex items-center gap-2 font-bold text-primary">
            <Calculator className="size-4" /> Loan Calculator
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-primary">Loan amount</label>
              <Input type="number" value={principal} onChange={(e) => setPrincipal(Number(e.target.value) || 0)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-primary">Interest rate (%)</label>
              <Input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-primary">Term (months)</label>
              <Input type="number" value={term} onChange={(e) => setTerm(Number(e.target.value) || 1)} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[var(--radius-md)] bg-bg-muted p-4">
              <p className="text-xs text-text-subtle">Monthly Payment</p>
              <p className="mt-1 font-display text-xl font-extrabold text-primary">{formatCurrency(monthlyPayment)}</p>
            </div>
            <div className="rounded-[var(--radius-md)] bg-bg-muted p-4">
              <p className="text-xs text-text-subtle">Total Interest</p>
              <p className="mt-1 font-display text-xl font-extrabold text-primary">{formatCurrency(totalInterest)}</p>
            </div>
            <div className="rounded-[var(--radius-md)] bg-bg-muted p-4">
              <p className="text-xs text-text-subtle">Total Repayment</p>
              <p className="mt-1 font-display text-xl font-extrabold text-primary">{formatCurrency(totalPayment)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
