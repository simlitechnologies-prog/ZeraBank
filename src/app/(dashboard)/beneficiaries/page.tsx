"use client";

import { useState } from "react";
import { Star, Plus, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockBeneficiaries } from "@/data/mock-beneficiaries";
import { getInitials, maskAccountNumber } from "@/lib/utils";

export default function BeneficiariesPage() {
  const [beneficiaries, setBeneficiaries] = useState(mockBeneficiaries);

  function toggleFavorite(id: string) {
    setBeneficiaries((prev) => prev.map((b) => (b.id === id ? { ...b, isFavorite: !b.isFavorite } : b)));
  }

  function remove(id: string) {
    setBeneficiaries((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Beneficiaries</h1>
          <p className="text-sm text-text-muted">People and businesses you send money to often.</p>
        </div>
        <Button size="sm">
          <Plus className="size-4" /> Add Beneficiary
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {beneficiaries.map((b) => (
          <Card key={b.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
                    {getInitials(b.name)}
                  </span>
                  <div>
                    <p className="font-bold text-primary">{b.name}</p>
                    <p className="text-xs text-text-subtle">{b.bankName}</p>
                  </div>
                </div>
                <button onClick={() => toggleFavorite(b.id)} aria-label="Toggle favorite">
                  <Star className={`size-4 ${b.isFavorite ? "fill-warning text-warning" : "text-text-subtle"}`} />
                </button>
              </div>
              <p className="mt-3 text-sm text-text-muted">{maskAccountNumber(b.accountNumber)}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" className="flex-1">
                  <Send className="size-3.5" /> Send
                </Button>
                <Button size="sm" variant="outline" onClick={() => remove(b.id)} aria-label="Remove beneficiary">
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
