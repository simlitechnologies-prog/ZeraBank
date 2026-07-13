"use client";

import { useState } from "react";
import { Home, Shield, Plane, Laptop, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/components/forms/form-field";
import { mockSavingsGoals } from "@/data/mock-savings-goals";
import { formatCurrency, formatDate } from "@/lib/utils";

const ICONS: Record<string, typeof Home> = { home: Home, shield: Shield, plane: Plane, laptop: Laptop };

export default function SavingsGoalsPage() {
  const [goals, setGoals] = useState(mockSavingsGoals);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", targetAmount: "", monthlyContribution: "", targetDate: "" });

  function createGoal() {
    if (!form.name || !form.targetAmount) return;
    setGoals((prev) => [
      ...prev,
      {
        id: `goal_${prev.length + 1}`,
        userId: "current",
        name: form.name,
        icon: "home",
        targetAmount: Number(form.targetAmount),
        currentAmount: 0,
        monthlyContribution: Number(form.monthlyContribution) || 0,
        targetDate: form.targetDate || new Date().toISOString(),
        createdAt: new Date().toISOString(),
      },
    ]);
    setForm({ name: "", targetAmount: "", monthlyContribution: "", targetDate: "" });
    setShowModal(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Savings Goals</h1>
          <p className="text-sm text-text-muted">Set targets and watch your progress grow.</p>
        </div>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="size-4" /> New Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => {
          const Icon = ICONS[goal.icon] ?? Home;
          const progress = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
          return (
            <Card key={goal.id}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-bold text-primary">{goal.name}</p>
                    <p className="text-xs text-text-subtle">Target: {formatDate(goal.targetDate)}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-xl font-extrabold text-primary">{formatCurrency(goal.currentAmount)}</span>
                    <span className="text-sm text-text-muted">of {formatCurrency(goal.targetAmount)}</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-bg-subtle">
                    <div className="h-full rounded-full gradient-brand" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-text-subtle">{progress.toFixed(0)}% complete · {formatCurrency(goal.monthlyContribution)}/mo</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-primary">Create Savings Goal</h2>
                <button onClick={() => setShowModal(false)} aria-label="Close"><X className="size-5 text-text-muted" /></button>
              </div>
              <div className="mt-5 space-y-4">
                <FormField label="Goal name" htmlFor="goalName">
                  <Input id="goalName" placeholder="e.g. New Car" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </FormField>
                <FormField label="Target amount" htmlFor="targetAmount">
                  <Input id="targetAmount" type="number" placeholder="0.00" value={form.targetAmount} onChange={(e) => setForm({ ...form, targetAmount: e.target.value })} />
                </FormField>
                <FormField label="Monthly contribution" htmlFor="monthlyContribution">
                  <Input id="monthlyContribution" type="number" placeholder="0.00" value={form.monthlyContribution} onChange={(e) => setForm({ ...form, monthlyContribution: e.target.value })} />
                </FormField>
                <FormField label="Target date" htmlFor="targetDate">
                  <Input id="targetDate" type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} />
                </FormField>
                <Button className="w-full" onClick={createGoal}>Create Goal</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
