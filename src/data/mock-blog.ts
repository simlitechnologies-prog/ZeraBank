import {
  createRng,
  pick,
  randomInt,
  randomDateWithinDays,
} from "@/lib/seeded-random";
import type { BlogPost } from "@/types";

const CATEGORIES = [
  "Produkte",
  "Einblicke",
  "Presse",
  "Sicherheit",
  "Ratgeber",
];
const TITLES = [
  "Wie automatische Sparrundungen Ihnen helfen, ohne Nachzudenken zu sparen",
  "Zera Bank führt blitzschnelle Auslandsüberweisungen in 12 neue Länder ein",
  "5 Wege, um schneller einen Notgroschen aufzubauen",
  "Effektivzins verstehen: Wie Ihr Erspartes tatsächlich wächst",
  "Zera Bank als beste Digitalbank bei den Fintech Innovation Awards ausgezeichnet",
  "Ein Anfängerleitfaden für Investitionen mit Bruchteilsaktien",
  "Wie wir Ihr Geld schützen: Ein Blick in die Sicherheitsarchitektur der Zera Bank",
  "Was ist eine virtuelle Karte und wann sollten Sie sie nutzen?",
  "Zera Bank Geschäftskonto: Einfache Rechnungsstellung für Freiberufler",
  "So setzen Sie realistische Sparziele und erreichen sie tatsächlich",
  "Die versteckten Kosten von Überziehungszinsen und wie Sie sie vermeiden",
  "Transparenzbericht 2026 der Zera Bank: Gebühren, Betrug und Vertrauen",
  "Fremdwährungskonten erklärt: Wann brauchen Sie eines?",
  "Kreditzinsen erklärt: Was Ihren Zinssatz beeinflusst",
  "Wie die Betrugserkennung der Zera Bank im letzten Quartal 2 Mio. € Betrug verhinderte",
  "Budgetierung 101: Intelligente Kategorisierung Ihrer Ausgaben",
  "Zera Bank kooperiert mit lokalen Händlern für exklusive Cashback-Angebote",
  "Warum wir die Zera Bank ohne physische Filialen aufgebaut haben",
  "Kreditkarten vs. Debitkarten: Wofür sollten Sie welche nutzen?",
  "Hinter dem Design: Die Entwicklung des neuen Dashboards der Zera Bank",
  "Wie Gemeinschaftskonten funktionieren und wann sie sinnvoll sind",
  "Zera Bank Q2 2026: Geschäftsentwicklung und Kundenwachstum",
  "Investieren in volatilen Zeiten: Ein gelassener Umgang mit Marktschwankungen",
  "So reklamieren Sie eine Transaktion bei der Zera Bank",
  "Zera Bank Mobile-App-Update: Was ist neu in Version 4.2",
];

export function generateBlogPosts(count = 25): BlogPost[] {
  const rng = createRng(1212);
  const posts: BlogPost[] = [];

  // German author names
  const authors = [
    "Zera Bank Redaktionsteam",
    "Dr. Klaus Weber",
    "Petra Müller",
    "Hans Schmidt",
    "Sabine Fischer",
    "Thomas Hoffmann",
    "Andrea Becker",
  ];

  for (let i = 0; i < count; i++) {
    const title = TITLES[i % TITLES.length];
    const category = pick(rng, CATEGORIES);
    posts.push({
      id: `post_${(i + 1).toString().padStart(3, "0")}`,
      slug: title
        .toLowerCase()
        .replace(/[^a-z0-9äöüß]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .replace(/[ä]/g, "ae")
        .replace(/[ö]/g, "oe")
        .replace(/[ü]/g, "ue")
        .replace(/[ß]/g, "ss"),
      title,
      excerpt: `${title} — Die Zera Bank erklärt, was das für Sie bedeutet und wie Sie das Beste daraus machen.`,
      content: `${title}\n\nDieser Artikel beleuchtet ${title.toLowerCase()}. Die Zera Bank setzt sich dafür ein, Kunden über Funktionen, Sicherheitspraktiken und die breitere Fintech-Landschaft zu informieren.`,
      coverImage: "/blog-placeholder.jpg",
      author: pick(rng, authors),
      category,
      publishedAt: randomDateWithinDays(rng, 365).toISOString(),
      readMinutes: randomInt(rng, 3, 9),
    });
  }
  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export const mockBlogPosts = generateBlogPosts(25);
