export function TrustedBy() {
  const logos = [
    "Handelsblatt",
    "Frankfurter Allgemeine",
    "WirtschaftsWoche",
    "Capital",
    "Börsen-Zeitung",
    "Focus Money",
  ];
  return (
    <section className="border-y border-[var(--color-border)] bg-bg-muted py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-text-subtle">
          Erwähnt in
        </p>
        <div className="mt-6 grid grid-cols-3 items-center gap-8 sm:grid-cols-6">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-center font-display text-lg font-bold text-text-subtle/70"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
