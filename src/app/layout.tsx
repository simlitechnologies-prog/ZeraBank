import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Zera Bank — Intelligentes Banking. Besser leben.",
    template: "%s | Zera Bank",
  },
  description:
    "Die Zera Bank ist eine moderne Digitalbank für Privat- und Geschäftskonten, Sparen, Darlehen, Kreditkarten und Investitionen — Banking, das zu Ihrem Alltag passt.",
  metadataBase: new URL("https://zerabank.de"),
  openGraph: {
    title: "Zera Bank — Intelligentes Banking. Besser leben.",
    description:
      "Modernes Digital-Banking mit intelligenten Konten, Sparzielen, Echtzeit-Überweisungen und Investitionen — alles in einer App.",
    siteName: "Zera Bank",
    type: "website",
    locale: "de_DE",
    alternateLocale: "de_AT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zera Bank — Intelligentes Banking. Besser leben.",
    description: "Modernes Digital-Banking, das zu Ihrem Alltag passt.",
  },
  robots: { index: true, follow: true },
  // German-specific metadata
  alternates: {
    canonical: "https://zerabank.de",
    languages: {
      "de-DE": "https://zerabank.de",
      "de-AT": "https://zerabank.at",
      "de-CH": "https://zerabank.ch",
      "en-US": "https://zerabank.com",
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "google-site-verification-code", // Add your Google verification code
  },
  category: "banking",
  keywords: [
    "Digitalbank",
    "Online-Banking",
    "Girokonto",
    "Tagesgeld",
    "Kreditkarte",
    "Darlehen",
    "Investitionen",
    "Fintech",
    "Zera Bank",
    "Banking Deutschland",
  ],
  authors: [{ name: "Zera Bank AG" }],
  creator: "Zera Bank AG",
  publisher: "Zera Bank AG",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
