"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis } from "recharts";
import { TrendingUp, TrendingDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChartCard } from "@/components/charts/chart-card";
import { myInvestments, portfolioValue } from "@/data/mock-investments";
import { formatCurrency, cn } from "@/lib/utils";

const TYPE_COLORS: Record<string, string> = {
  stock: "#2563EB",
  etf: "#38BDF8",
  mutual_fund: "#10B981",
  crypto: "#F59E0B",
};

const PERFORMANCE = [
  { month: "Jan", value: 5400 }, { month: "Feb", value: 5650 }, { month: "Mar", value: 5300 },
  { month: "Apr", value: 5900 }, { month: "May", value: 6200 }, { month: "Jun", value: 6800 },
];

export default function InvestmentsPage() {
  const allocation = Object.entries(
    myInvestments.reduce<Record<string, number>>((acc, inv) => {
      acc[inv.type] = (acc[inv.type] ?? 0) + inv.value;
      return acc;
    }, {})
  ).map(([type, value]) => ({ type, value: Number(value.toFixed(0)) }));

  const totalGainLoss = myInvestments.reduce((sum, i) => sum + i.gainLoss, 0);
  const positive = totalGainLoss >= 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Investments</h1>
          <p className="text-sm text-text-muted">Your portfolio across stocks, ETFs, funds, and crypto.</p>
        </div>
        <Button size="sm">
          <Plus className="size-4" /> Buy Asset
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Card className="p-6">
          <p className="text-sm text-text-muted">Portfolio Value</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-primary">{formatCurrency(portfolioValue)}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-text-muted">Total Gain / Loss</p>
          <p className={cn("mt-2 flex items-center gap-1 font-display text-3xl font-extrabold", positive ? "text-success" : "text-danger")}>
            {positive ? <TrendingUp className="size-6" /> : <TrendingDown className="size-6" />}
            {formatCurrency(Math.abs(totalGainLoss))}
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-text-muted">Holdings</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-primary">{myInvestments.length}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ChartCard title="Performance" description="Portfolio value, last 6 months" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={PERFORMANCE}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} stroke="#94A3B8" />
              <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#94A3B8" />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
              <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Asset Allocation">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={allocation} dataKey="value" nameKey="type" innerRadius={50} outerRadius={75} paddingAngle={2}>
                {allocation.map((a, i) => <Cell key={i} fill={TYPE_COLORS[a.type]} />)}
              </Pie>
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {allocation.map((a) => (
              <div key={a.type} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 capitalize text-text-muted">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: TYPE_COLORS[a.type] }} />
                  {a.type.replace("_", " ")}
                </span>
                <span className="font-semibold text-primary">{formatCurrency(a.value)}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 font-bold text-primary">Holdings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-left text-xs text-text-subtle">
                  <th className="py-2 pr-4">Asset</th>
                  <th className="py-2 pr-4">Shares</th>
                  <th className="py-2 pr-4">Avg Cost</th>
                  <th className="py-2 pr-4">Price</th>
                  <th className="py-2 pr-4">Value</th>
                  <th className="py-2">Gain/Loss</th>
                </tr>
              </thead>
              <tbody>
                {myInvestments.map((inv) => (
                  <tr key={inv.id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-primary">{inv.name}</p>
                      <p className="text-xs text-text-subtle">{inv.symbol}</p>
                    </td>
                    <td className="py-3 pr-4 text-text-muted">{inv.shares}</td>
                    <td className="py-3 pr-4 text-text-muted">{formatCurrency(inv.avgCost)}</td>
                    <td className="py-3 pr-4 text-text-muted">{formatCurrency(inv.currentPrice)}</td>
                    <td className="py-3 pr-4 font-semibold text-primary">{formatCurrency(inv.value)}</td>
                    <td className={cn("py-3 font-semibold", inv.gainLoss >= 0 ? "text-success" : "text-danger")}>
                      {inv.gainLoss >= 0 ? "+" : ""}{inv.gainLossPercent}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
