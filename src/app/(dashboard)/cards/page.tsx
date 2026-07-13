"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Snowflake, Plus, Eye, EyeOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { mockCards } from "@/data/mock-cards";
import { formatCurrency } from "@/lib/utils";
import type { Card as CardType } from "@/types";

const STATUS_VARIANT = {
  active: "success",
  frozen: "info",
  expired: "danger",
  cancelled: "default",
} as const;

function VirtualCard({
  card,
  revealed,
  onToggleReveal,
}: {
  card: CardType;
  revealed: boolean;
  onToggleReveal: () => void;
}) {
  return (
    <motion.div
      whileHover={{ rotateY: 3, rotateX: -3 }}
      style={{
        background: `linear-gradient(135deg, ${card.color} 0%, #1E293B 100%)`,
      }}
      className="relative aspect-[1.6/1] w-full rounded-[var(--radius-lg)] p-6 text-white shadow-[var(--shadow-elevated)]"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-white/60">
          Zera Bank
        </span>
        <button
          onClick={onToggleReveal}
          className="text-white/60 hover:text-white"
          aria-label="Toggle card number visibility"
        >
          {revealed ? (
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>
      </div>
      <p className="mt-8 font-mono text-lg tracking-widest">
        {revealed
          ? card.cardNumber
          : `•••• •••• •••• ${card.cardNumber.slice(-4)}`}
      </p>
      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase text-white/50">Card Holder</p>
          <p className="text-sm font-semibold">{card.cardholderName}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase text-white/50">Expires</p>
          <p className="text-sm font-semibold">
            {card.expiryMonth.toString().padStart(2, "0")}/{card.expiryYear}
          </p>
        </div>
        <span className="font-display text-lg font-extrabold capitalize">
          {card.network}
        </span>
      </div>
      {card.status === "frozen" && (
        <div className="absolute inset-0 flex items-center justify-center rounded-[var(--radius-lg)] bg-primary/60 backdrop-blur-sm">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Snowflake className="size-4" /> Card Frozen
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default function CardsPage() {
  const [cards, setCards] = useState(mockCards);
  const [activeId, setActiveId] = useState(mockCards[0].id);
  const [revealed, setRevealed] = useState(false);
  const active = cards.find((c) => c.id === activeId)!;

  function toggleFreeze() {
    setCards((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, status: c.status === "frozen" ? "active" : "frozen" }
          : c,
      ),
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">
            Cards
          </h1>
          <p className="text-sm text-text-muted">
            Manage your debit, credit, and virtual cards.
          </p>
        </div>
        <Button size="sm">
          <Plus className="size-4" /> Issue Virtual Card
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          {cards.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveId(c.id);
                setRevealed(false);
              }}
              className={`flex w-full items-center justify-between rounded-[var(--radius-lg)] border p-4 text-left ${
                c.id === activeId
                  ? "border-secondary bg-secondary/5"
                  : "border-[var(--color-border)] bg-white"
              }`}
            >
              <div>
                <p className="text-sm font-bold capitalize text-primary">
                  {c.type} Card
                </p>
                <p className="text-xs text-text-subtle">
                  •••• {c.cardNumber.slice(-4)}
                </p>
              </div>
              <Badge variant={STATUS_VARIANT[c.status]}>{c.status}</Badge>
            </button>
          ))}
        </div>

        <div className="space-y-5 lg:col-span-2">
          <VirtualCard
            card={active}
            revealed={revealed}
            onToggleReveal={() => setRevealed((r) => !r)}
          />

          <div className="flex flex-wrap gap-3">
            <Button
              variant={active.status === "frozen" ? "primary" : "outline"}
              onClick={toggleFreeze}
            >
              <Snowflake className="size-4" />{" "}
              {active.status === "frozen" ? "Unfreeze Card" : "Freeze Card"}
            </Button>
            <Button variant="outline">
              <RefreshCw className="size-4" /> Replace Card
            </Button>
          </div>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-primary">Spending Limit</h3>
              <div className="mt-3 flex items-center justify-between text-sm text-text-muted">
                <span>
                  {formatCurrency(active.spentThisMonth)} spent this month
                </span>
                <span>{formatCurrency(active.spendingLimit)} limit</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-bg-subtle">
                <div
                  className="h-full rounded-full bg-secondary"
                  style={{
                    width: `${Math.min(100, (active.spentThisMonth / active.spendingLimit) * 100)}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
