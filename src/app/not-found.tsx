import Link from "next/link";
import { Landmark, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gradient-mesh px-6 text-center text-white">
      <span className="flex size-14 items-center justify-center rounded-[var(--radius-md)] bg-white/10 text-white backdrop-blur">
        <Landmark className="size-7" />
      </span>
      <h1 className="mt-8 font-display text-6xl font-extrabold">404</h1>
      <p className="mt-3 text-lg text-white/70">We couldn&apos;t find the page you&apos;re looking for.</p>
      <Button variant="accent" size="lg" className="mt-8" asChild>
        <Link href="/">
          <ArrowLeft className="size-4" /> Back to home
        </Link>
      </Button>
    </div>
  );
}
