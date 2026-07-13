import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHero({ eyebrow, title, description, className }: PageHeroProps) {
  return (
    <section className={cn("gradient-mesh py-20 text-white lg:py-28", className)}>
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        {eyebrow && (
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {description && <p className="mx-auto mt-5 max-w-2xl text-white/70">{description}</p>}
      </div>
    </section>
  );
}
