"use client";

import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockAccounts } from "@/data/mock-accounts";

function lastNMonths(n: number) {
  const months: { label: string; key: string }[] = [];
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      label: d.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      key: `${d.getFullYear()}-${d.getMonth()}`,
    });
  }
  return months;
}

export default function StatementsPage() {
  const months = lastNMonths(12);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-primary">Statements</h1>
        <p className="text-sm text-text-muted">Download monthly statements for any of your accounts.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {mockAccounts.map((account) => (
          <Card key={account.id}>
            <CardContent className="p-6">
              <h2 className="font-bold text-primary">{account.name}</h2>
              <p className="text-xs text-text-subtle">{account.iban}</p>
              <div className="mt-4 max-h-72 space-y-1 overflow-y-auto">
                {months.map((m) => (
                  <div key={m.key} className="flex items-center justify-between rounded-[var(--radius-md)] px-3 py-2.5 hover:bg-bg-muted">
                    <div className="flex items-center gap-3">
                      <FileText className="size-4 text-text-subtle" />
                      <span className="text-sm text-primary">{m.label}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="size-3.5" /> PDF
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
