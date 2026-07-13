"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { formatCurrency, cn } from "@/lib/utils";

interface BalanceCardProps {
  label: string;
  balance: number;
  currency?: string;
  changePercent?: number;
  className?: string;
}

export function BalanceCard({ label, balance, currency = "GHS", changePercent, className }: BalanceCardProps) {
  const [hidden, setHidden] = useState(false);
  const positive = (changePercent ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("rounded-[var(--radius-xl)] gradient-mesh p-7 text-white shadow-[var(--shadow-elevated)]", className)}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/60">{label}</span>
        <button onClick={() => setHidden((h) => !h)} className="text-white/60 hover:text-white" aria-label="Toggle balance visibility">
          {hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      <div className="mt-3 font-display text-4xl font-extrabold">
        {hidden ? "••••••" : formatCurrency(balance, currency)}
      </div>
      {changePercent !== undefined && (
        <div className={cn("mt-2 flex items-center gap-1 text-sm font-medium", positive ? "text-success-light" : "text-danger-light")}>
          {positive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
          {positive ? "+" : ""}
          {changePercent}% this month
        </div>
      )}
    </motion.div>
  );
}
