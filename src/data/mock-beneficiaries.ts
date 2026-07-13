import { createRng, randomInt } from "@/lib/seeded-random";
import type { Beneficiary } from "@/types";
import { currentUser } from "./mock-users";

const rng = createRng(91);

function acct() {
  return Array.from({ length: 10 }, () => randomInt(rng, 0, 9)).join("");
}

// German IBAN format for beneficiaries
function generateGermanIban(accountNumber: string, bankCode: string) {
  // Format: DE + BLZ (8 digits) + account number (10 digits)
  return `DE${bankCode}${accountNumber.padStart(10, "0")}`;
}

export const mockBeneficiaries: Beneficiary[] = [
  {
    id: "ben_01",
    userId: currentUser.id,
    name: "Hans Schmidt",
    bankName: "Deutsche Bank",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "50070010"), // Deutsche Bank BLZ
    isFavorite: true,
    createdAt: "2025-01-12T10:00:00.000Z",
  },
  {
    id: "ben_02",
    userId: currentUser.id,
    name: "Petra Müller",
    bankName: "Commerzbank",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "50040000"), // Commerzbank BLZ
    isFavorite: true,
    createdAt: "2025-02-03T10:00:00.000Z",
  },
  {
    id: "ben_03",
    userId: currentUser.id,
    name: "Klaus Weber",
    bankName: "Sparkasse KölnBonn",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "37050198"), // Sparkasse KölnBonn BLZ
    isFavorite: false,
    createdAt: "2025-03-21T10:00:00.000Z",
  },
  {
    id: "ben_04",
    userId: currentUser.id,
    name: "Verein der Wirtschaftsfreunde", // German association
    bankName: "Volksbank Mittelhessen",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "51390000"), // Volksbank BLZ
    isFavorite: false,
    createdAt: "2025-04-15T10:00:00.000Z",
  },
  {
    id: "ben_05",
    userId: currentUser.id,
    name: "Dr. Sabine Fischer",
    bankName: "Postbank",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "50010060"), // Postbank BLZ
    swiftCode: "PBNKDEFF",
    email: "sabine.fischer@example.com",
    isFavorite: false,
    createdAt: "2025-05-08T10:00:00.000Z",
  },
  {
    id: "ben_06",
    userId: currentUser.id,
    name: "Michael Hoffmann",
    bankName: "DZ Bank",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "50060400"), // DZ Bank BLZ
    isFavorite: false,
    createdAt: "2025-06-02T10:00:00.000Z",
  },
  {
    id: "ben_07",
    userId: currentUser.id,
    name: "Andrea Becker",
    bankName: "ING Deutschland",
    accountNumber: acct(),
    iban: generateGermanIban(acct(), "50020900"), // ING BLZ
    isFavorite: true,
    createdAt: "2025-06-18T10:00:00.000Z",
  },
];
