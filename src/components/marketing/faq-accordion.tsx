"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
      {items.map((item) => (
        <div key={item.id}>
          <button
            onClick={() => setOpen(open === item.id ? null : item.id)}
            className="flex w-full items-center justify-between px-6 py-5 text-left"
            aria-expanded={open === item.id}
          >
            <span className="font-semibold text-primary">{item.question}</span>
            <ChevronDown className={cn("size-4 shrink-0 text-text-muted transition-transform", open === item.id && "rotate-180")} />
          </button>
          {open === item.id && (
            <div className="px-6 pb-5 text-sm text-text-muted">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}
