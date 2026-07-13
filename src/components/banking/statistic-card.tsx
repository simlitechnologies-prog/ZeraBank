"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface StatisticCardProps {
  icon?: ReactNode;
  value: string;
  label: string;
  className?: string;
  delay?: number;
}

export function StatisticCard({ icon, value, label, className, delay = 0 }: StatisticCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6 text-center shadow-[var(--shadow-card)]",
        className
      )}
    >
      {icon && (
        <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
          {icon}
        </div>
      )}
      <div className="font-display text-3xl font-extrabold text-primary">{value}</div>
      <div className="mt-1 text-sm text-text-muted">{label}</div>
    </motion.div>
  );
}
