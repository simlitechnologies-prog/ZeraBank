import Link from "next/link";
import { Landmark, ShieldCheck } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <Link
          href="/"
          className="mb-10 flex items-center gap-2 font-display text-xl font-extrabold text-primary"
        >
          <span className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] gradient-brand text-white">
            <Landmark className="size-5" />
          </span>
          Zera Bank
        </Link>
        <div className="mx-auto w-full max-w-md">{children}</div>
      </div>
      <div className="relative hidden flex-col justify-between gradient-mesh p-12 text-white lg:flex">
        <div />
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
            <ShieldCheck className="size-3.5 text-accent" /> Bank-grade security
          </span>
          <h2 className="mt-5 max-w-md font-display text-3xl font-extrabold leading-tight">
            Your money, your data, protected at every step.
          </h2>
          <p className="mt-4 max-w-sm text-white/60">
            256-bit encryption, biometric login, and real-time fraud monitoring
            — built into every account.
          </p>
        </div>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Zera Bank. All rights reserved.
        </p>
      </div>
    </div>
  );
}
