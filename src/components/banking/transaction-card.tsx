import {
  ShoppingCart, Car, Zap, Film, Utensils, ShoppingBag, Repeat,
  HeartPulse, Home, MoreHorizontal, ArrowDownLeft, ArrowUpRight,
} from "lucide-react";
import type { Transaction } from "@/types";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const CATEGORY_ICONS = {
  groceries: ShoppingCart,
  transport: Car,
  utilities: Zap,
  entertainment: Film,
  dining: Utensils,
  shopping: ShoppingBag,
  income: ArrowDownLeft,
  transfer: Repeat,
  subscription: Repeat,
  healthcare: HeartPulse,
  rent: Home,
  other: MoreHorizontal,
};

const STATUS_VARIANT = {
  completed: "success",
  pending: "warning",
  failed: "danger",
  reversed: "default",
} as const;

export function TransactionCard({ transaction }: { transaction: Transaction }) {
  const Icon = CATEGORY_ICONS[transaction.category];
  const isCredit = transaction.type === "credit";

  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] py-4 last:border-0">
      <div className="flex items-center gap-3.5">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            isCredit ? "bg-success-bg text-success" : "bg-bg-subtle text-text-muted"
          )}
        >
          <Icon className="size-[18px]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">{transaction.merchant}</p>
          <p className="text-xs text-text-subtle">
            {formatDate(transaction.date)} · {transaction.reference}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className={cn("text-sm font-bold", isCredit ? "text-success" : "text-primary")}>
          {isCredit ? "+" : "-"}
          {formatCurrency(transaction.amount, transaction.currency)}
        </span>
        <Badge variant={STATUS_VARIANT[transaction.status]}>{transaction.status}</Badge>
      </div>
    </div>
  );
}

export function TransactionDirectionIcon({ type }: { type: Transaction["type"] }) {
  return type === "credit" ? (
    <ArrowDownLeft className="size-4 text-success" />
  ) : (
    <ArrowUpRight className="size-4 text-danger" />
  );
}
