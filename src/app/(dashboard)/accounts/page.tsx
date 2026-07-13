"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AccountCard } from "@/components/banking/account-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockAccounts } from "@/data/mock-accounts";
import { mockTransactions } from "@/data/mock-transactions";
import { TransactionCard } from "@/components/banking/transaction-card";
import { formatCurrency } from "@/lib/utils";

export default function AccountsPage() {
  const [selectedId, setSelectedId] = useState(mockAccounts[0].id);
  const selected = mockAccounts.find((a) => a.id === selectedId)!;
  const accountTransactions = mockTransactions.filter((t) => t.accountId === selectedId).slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Accounts</h1>
          <p className="text-sm text-text-muted">Manage all your checking, savings, and business accounts.</p>
        </div>
        <Button size="sm">
          <Plus className="size-4" /> Open New Account
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          {mockAccounts.map((acc) => (
            <button key={acc.id} onClick={() => setSelectedId(acc.id)} className="block w-full text-left">
              <AccountCard account={acc} />
            </button>
          ))}
        </div>

        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-bold text-primary">{selected.name}</h2>
                <p className="text-sm text-text-subtle">{selected.iban}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-text-subtle">Available Balance</p>
                <p className="font-display text-2xl font-extrabold text-primary">
                  {formatCurrency(selected.availableBalance, selected.currency)}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Account Number", value: selected.accountNumber },
                { label: "Type", value: selected.type },
                { label: "Status", value: selected.status },
                { label: "Interest Rate", value: selected.interestRate ? `${selected.interestRate}%` : "N/A" },
              ].map((item) => (
                <div key={item.label} className="rounded-[var(--radius-md)] bg-bg-muted p-3">
                  <p className="text-xs text-text-subtle">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold capitalize text-primary">{item.value}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 mb-2 font-bold text-primary">Recent Activity</h3>
            <div>
              {accountTransactions.length === 0 ? (
                <p className="py-6 text-center text-sm text-text-muted">No transactions on this account yet.</p>
              ) : (
                accountTransactions.map((t) => <TransactionCard key={t.id} transaction={t} />)
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
