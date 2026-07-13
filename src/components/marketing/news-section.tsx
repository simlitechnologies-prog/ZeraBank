import Link from "next/link";
import { ArrowRight } from "lucide-react";

const NEWS = [
  {
    title:
      "Zera Bank führt blitzschnelle Auslandsüberweisungen in 12 neue Länder ein",
    category: "Produkt",
    date: "18. Juni 2026",
  },
  {
    title:
      "Wie automatische Sparrundungen Kunden im letzten Quartal 40 Mio. € sparen halfen",
    category: "Einblicke",
    date: "5. Juni 2026",
  },
  {
    title:
      "Zera Bank als beste Digitalbank bei den Fintech Innovation Awards ausgezeichnet",
    category: "Presse",
    date: "22. Mai 2026",
  },
];

export function NewsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
            Aktuelles von der Zera Bank
          </h2>
          <Link
            href="/blog"
            className="hidden items-center gap-1 text-sm font-semibold text-secondary sm:flex"
          >
            Alle anzeigen <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NEWS.map((n) => (
            <Link
              key={n.title}
              href="/blog"
              className="group rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6 transition-shadow hover:shadow-[var(--shadow-elevated)]"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
                {n.category}
              </span>
              <h3 className="mt-3 text-lg font-bold text-primary group-hover:text-secondary">
                {n.title}
              </h3>
              <p className="mt-4 text-xs text-text-subtle">{n.date}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
