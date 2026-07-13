import {
  createRng,
  pick,
  pickWeighted,
  randomFloat,
  randomDateWithinDays,
} from "@/lib/seeded-random";
import { generateReference } from "@/lib/utils";
import type { Transaction, TransactionCategory } from "@/types";
import { mockAccounts } from "./mock-accounts";

// German merchants with realistic German names
const MERCHANTS: Record<TransactionCategory, string[]> = {
  groceries: [
    "EDEKA",
    "REWE",
    "ALDI",
    "LIDL",
    "Kaufland",
    "Netto",
    "Penny Markt",
  ],
  transport: [
    "DB Bahn",
    "Uber",
    "Deutsche Bahn",
    "Shell",
    "Aral Tankstelle",
    "MVV München",
    "BVG Berlin",
  ],
  utilities: [
    "Stadtwerke Strom",
    "Vodafone Kabel",
    "Telekom Deutschland",
    "Stadtwerke Gas",
    "Wasserversorgung",
  ],
  entertainment: [
    "Cinestar Kino",
    "Netflix",
    "Spotify",
    "Sky Deutschland",
    "Eventim Tickets",
    "Cineplex",
  ],
  dining: [
    "McDonald's",
    "Burger King",
    "Vapiano",
    "Nordsee",
    "Subway",
    "Starbucks",
  ],
  shopping: [
    "Zalando",
    "Amazon",
    "Otto",
    "MediaMarkt",
    "Saturn",
    "H&M",
    "IKEA",
  ],
  income: [
    "Gehalt",
    "Freiberufler Rechnung",
    "Dividendenauszahlung",
    "Honorar",
  ],
  transfer: [
    "SEPA-Überweisung",
    "Dauerauftrag",
    "Konto intern",
    "Handelsblatt",
  ],
  subscription: [
    "Netflix",
    "Spotify",
    "Disney+",
    "Apple Music",
    "Microsoft 365",
    "Adobe Creative Cloud",
  ],
  healthcare: [
    "Allgemeines Krankenhaus",
    "Apotheke am Markt",
    "Ärztezentrum",
    "Sanitätshaus",
  ],
  rent: ["Hausverwaltung", "Miete", "Immobilienmanagement"],
  other: ["Geldautomat", "Bankgebühr", "Sonstiges", "Kontoführungsgebühr"],
};

const CATEGORY_WEIGHTS: { value: TransactionCategory; weight: number }[] = [
  { value: "groceries", weight: 14 },
  { value: "transport", weight: 12 },
  { value: "dining", weight: 14 },
  { value: "shopping", weight: 10 },
  { value: "utilities", weight: 8 },
  { value: "entertainment", weight: 7 },
  { value: "subscription", weight: 8 },
  { value: "healthcare", weight: 5 },
  { value: "rent", weight: 4 },
  { value: "income", weight: 8 },
  { value: "transfer", weight: 6 },
  { value: "other", weight: 4 },
];

function amountForCategory(
  rng: () => number,
  category: TransactionCategory,
): number {
  switch (category) {
    case "income":
      return randomFloat(rng, 800, 6500);
    case "rent":
      return randomFloat(rng, 600, 2200);
    case "transfer":
      return randomFloat(rng, 20, 1500);
    case "utilities":
      return randomFloat(rng, 30, 350);
    case "subscription":
      return randomFloat(rng, 5, 60);
    case "healthcare":
      return randomFloat(rng, 20, 600);
    case "shopping":
      return randomFloat(rng, 15, 800);
    default:
      return randomFloat(rng, 5, 250);
  }
}

export function generateTransactions(count = 500): Transaction[] {
  const rng = createRng(123);
  const transactions: Transaction[] = [];

  for (let i = 0; i < count; i++) {
    const category = pickWeighted(rng, CATEGORY_WEIGHTS);
    const isIncome = category === "income";
    const merchant = pick(rng, MERCHANTS[category]);
    const account = pick(
      rng,
      mockAccounts.filter((a) => a.currency === "EUR"),
    );
    const amount = amountForCategory(rng, category);
    const date = randomDateWithinDays(rng, 365);

    // German transaction descriptions
    let description = `${merchant} - ${category === "income" ? "Gutschrift" : "Belastung"}`;
    if (category === "transfer") {
      description = `${merchant} von ${isIncome ? "eingegangen" : "ausgegangen"}`;
    } else if (category === "rent") {
      description = `Miete ${date.toLocaleString("de-DE", { month: "long", year: "numeric" })}`;
    } else if (category === "utilities") {
      description = `${merchant} ${date.toLocaleString("de-DE", { month: "long", year: "numeric" })}`;
    }

    transactions.push({
      id: `txn_${(i + 1).toString().padStart(5, "0")}`,
      accountId: account.id,
      merchant,
      description,
      category,
      type: isIncome ? "credit" : "debit",
      amount,
      currency: account.currency,
      date: date.toISOString(),
      status: pickWeighted(rng, [
        { value: "completed" as const, weight: 90 },
        { value: "pending" as const, weight: 6 },
        { value: "failed" as const, weight: 3 },
        { value: "reversed" as const, weight: 1 },
      ]),
      reference: generateReference("TXN"),
    });
  }

  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export const mockTransactions = generateTransactions(500);
