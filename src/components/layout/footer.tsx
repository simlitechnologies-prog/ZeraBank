import Link from "next/link";
import { Landmark, Globe, MessageCircle, Camera, Share2 } from "lucide-react";

const COLUMNS = [
  {
    title: "Privatkunden",
    links: [
      { label: "Privatkunden-Banking", href: "/privatkunden" },
      { label: "Tagesgeld & Sparen", href: "/sparen" },
      { label: "Girokonten", href: "/girokonten" },
      { label: "Kreditkarten", href: "/kreditkarten" },
      { label: "Darlehen", href: "/darlehen" },
      { label: "Mobile Banking", href: "/mobile-banking" },
    ],
  },
  {
    title: "Geschäftskunden",
    links: [
      { label: "Geschäftskunden-Banking", href: "/geschaeftskunden" },
      { label: "Investitionen", href: "/investitionen" },
      { label: "Preise & Konditionen", href: "/preise" },
    ],
  },
  {
    title: "Unternehmen",
    links: [
      { label: "Über uns", href: "/ueber-uns" },
      { label: "Karriere", href: "/karriere" },
      { label: "Blog", href: "/blog" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Hilfe-Center", href: "/support" },
      { label: "FAQ", href: "/faq" },
      { label: "Sicherheit", href: "/sicherheit" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "AGB", href: "/agb" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-bg-muted">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-6">
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-display text-xl font-extrabold text-primary"
            >
              <span className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] gradient-brand text-white">
                <Landmark className="size-5" />
              </span>
              Zera Bank
            </Link>
            <p className="mt-4 max-w-xs text-sm text-text-muted">
              Intelligentes Banking. Besser leben. Modernes Digital-Banking, das
              zu Ihrem Alltag passt.
            </p>
            <div className="mt-6 flex gap-3">
              {[Globe, MessageCircle, Camera, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] text-text-muted hover:bg-white hover:text-secondary"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-primary">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row">
          <p className="text-xs text-text-subtle">
            © {new Date().getFullYear()} Zera Bank AG. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-xs text-text-subtle">
            <Link href="/datenschutz" className="hover:text-secondary">
              Datenschutz
            </Link>
            <Link href="/agb" className="hover:text-secondary">
              AGB
            </Link>
            <Link href="/sicherheit" className="hover:text-secondary">
              Sicherheit
            </Link>
            <Link href="/impressum" className="hover:text-secondary">
              Impressum
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
