"use client";

import { useMemo, useState } from "react";
import { Search, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TransactionCard } from "@/components/banking/transaction-card";
import { mockTransactions } from "@/data/mock-transactions";
import type { TransactionCategory, TransactionStatus } from "@/types";

const CATEGORIES: (TransactionCategory | "all")[] = [
  "all", "groceries", "transport", "dining", "shopping", "utilities", "entertainment",
  "subscription", "healthcare", "rent", "income", "transfer", "other",
];
const STATUSES: (TransactionStatus | "all")[] = ["all", "completed", "pending", "failed", "reversed"];

const PAGE_SIZE = 10;

export default function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<TransactionCategory | "all">("all");
  const [status, setStatus] = useState<TransactionStatus | "all">("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return mockTransactions.filter((t) => {
      const matchesQuery = t.merchant.toLowerCase().includes(query.toLowerCase()) || t.reference.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" || t.category === category;
      const matchesStatus = status === "all" || t.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [query, category, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateFilter(setter: () => void) {
    setter();
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Transactions</h1>
          <p className="text-sm text-text-muted">{filtered.length} transactions found</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="size-4" /> Export
        </Button>
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-5">
          <div className="relative min-w-[220px] flex-1">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
            <Input
              placeholder="Search merchant or reference..."
              className="pl-10"
              value={query}
              onChange={(e) => updateFilter(() => setQuery(e.target.value))}
            />
          </div>
          <select
            value={category}
            onChange={(e) => updateFilter(() => setCategory(e.target.value as TransactionCategory | "all"))}
            className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary capitalize focus:border-secondary focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="capitalize">{c === "all" ? "All categories" : c}</option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => updateFilter(() => setStatus(e.target.value as TransactionStatus | "all"))}
            className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary capitalize focus:border-secondary focus:outline-none"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s === "all" ? "All statuses" : s}</option>
            ))}
          </select>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          {pageItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-text-muted">No transactions match your filters.</p>
          ) : (
            pageItems.map((t) => <TransactionCard key={t.id} transaction={t} />)
          )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-sm text-text-muted">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="size-4" /> Prev
          </Button>
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            Next <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
