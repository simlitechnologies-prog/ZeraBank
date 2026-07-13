"use client";

import Link from "next/link";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { Send, Plus, FileText, ArrowRight, TrendingUp } from "lucide-react";
import { BalanceCard } from "@/components/banking/balance-card";
import { AccountCard } from "@/components/banking/account-card";
import { TransactionCard } from "@/components/banking/transaction-card";
import { ChartCard } from "@/components/charts/chart-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { currentUser } from "@/data/mock-users";
import { mockAccounts, totalBalance } from "@/data/mock-accounts";
import { mockTransactions } from "@/data/mock-transactions";
import { myLoans } from "@/data/mock-loans";
import { formatCurrency } from "@/lib/utils";

const SPENDING_TREND = [
  { month: "Jan", spending: 3200 },
  { month: "Feb", spending: 2800 },
  { month: "Mar", spending: 3600 },
  { month: "Apr", spending: 3100 },
  { month: "May", spending: 4200 },
  { month: "Jun", spending: 3450 },
];

const CATEGORY_COLORS: Record<string, string> = {
  groceries: "#2563EB",
  dining: "#38BDF8",
  transport: "#10B981",
  shopping: "#F59E0B",
  utilities: "#0F172A",
  other: "#94A3B8",
};

export default function DashboardPage() {
  const recentTransactions = mockTransactions.slice(0, 5);
  const upcomingLoan = myLoans.find((l) => l.status === "active");

  const expenseBreakdown = Object.entries(
    mockTransactions
      .filter((t) => t.type === "debit")
      .slice(0, 200)
      .reduce<Record<string, number>>((acc, t) => {
        acc[t.category] = (acc[t.category] ?? 0) + t.amount;
        return acc;
      }, {})
  )
    .map(([name, value]) => ({ name, value: Number(value.toFixed(0)) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">
            Welcome back, {currentUser.firstName}
          </h1>
          <p className="text-sm text-text-muted">Here&apos;s what&apos;s happening with your money today.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/transfers"><Send className="size-4" /> Transfer</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/cards"><Plus className="size-4" /> Add Card</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <BalanceCard label="Total Balance (GHS accounts)" balance={totalBalance} changePercent={12.4} />
        <Card className="flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">Savings Goals Progress</span>
            <TrendingUp className="size-4 text-success" />
          </div>
          <div className="mt-3 font-display text-3xl font-extrabold text-primary">68%</div>
          <p className="mt-1 text-sm text-text-muted">$40,800 toward New Home Deposit</p>
        </Card>
        <Card className="flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">Next Loan Payment</span>
            <FileText className="size-4 text-secondary" />
          </div>
          <div className="mt-3 font-display text-3xl font-extrabold text-primary">
            {upcomingLoan ? formatCurrency(upcomingLoan.monthlyPayment) : "—"}
          </div>
          <p className="mt-1 text-sm text-text-muted">
            {upcomingLoan ? `Due ${new Date(upcomingLoan.nextPaymentDate).toLocaleDateString()}` : "No active loans"}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-primary">Your Accounts</h2>
            <Link href="/accounts" className="text-sm font-semibold text-secondary hover:underline">View all</Link>
          </div>
          {mockAccounts.map((acc) => (
            <AccountCard key={acc.id} account={acc} href="/accounts" />
          ))}
        </div>

        <div className="lg:col-span-2">
          <ChartCard title="Monthly Spending" description="Last 6 months">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={SPENDING_TREND}>
                <defs>
                  <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} stroke="#94A3B8" />
                <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#94A3B8" />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Area type="monotone" dataKey="spending" stroke="#2563EB" strokeWidth={2.5} fill="url(#spendGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between p-6 pb-0">
            <h2 className="font-bold text-primary">Recent Transactions</h2>
            <Link href="/transactions" className="flex items-center gap-1 text-sm font-semibold text-secondary hover:underline">
              View all <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <CardContent>
            {recentTransactions.map((t) => (
              <TransactionCard key={t.id} transaction={t} />
            ))}
          </CardContent>
        </Card>

        <ChartCard title="Expense Breakdown" description="Top spending categories">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={expenseBreakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {expenseBreakdown.map((entry, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[entry.name] ?? "#94A3B8"} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {expenseBreakdown.map((e) => (
              <div key={e.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 capitalize text-text-muted">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[e.name] ?? "#94A3B8" }} />
                  {e.name}
                </span>
                <span className="font-semibold text-primary">{formatCurrency(e.value)}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
