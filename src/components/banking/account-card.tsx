import Link from "next/link";
import { Wallet, PiggyBank, Building2, Globe, Users2, ArrowRight } from "lucide-react";
import type { Account } from "@/types";
import { formatCurrency, maskAccountNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const ICONS = {
  checking: Wallet,
  savings: PiggyBank,
  business: Building2,
  foreign: Globe,
  joint: Users2,
};

const STATUS_VARIANT = {
  active: "success",
  frozen: "warning",
  closed: "danger",
  pending: "info",
} as const;

export function AccountCard({ account, href }: { account: Account; href?: string }) {
  const Icon = ICONS[account.type];
  const content = (
    <div className="flex items-center justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-5 transition-shadow hover:shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-4">
        <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] bg-secondary/10 text-secondary">
          <Icon className="size-5" />
        </div>
        <div>
          <p className="font-bold text-primary">{account.name}</p>
          <p className="text-xs text-text-subtle">{maskAccountNumber(account.accountNumber)}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-display text-lg font-extrabold text-primary">
          {formatCurrency(account.balance, account.currency)}
        </p>
        <Badge variant={STATUS_VARIANT[account.status]} className="mt-1">
          {account.status}
        </Badge>
      </div>
      {href && <ArrowRight className="ml-3 size-4 text-text-subtle" />}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
