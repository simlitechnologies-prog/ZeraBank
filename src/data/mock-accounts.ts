import { createRng, randomInt } from "@/lib/seeded-random";
import type { Account } from "@/types";
import { currentUser } from "./mock-users";

const rng = createRng(7);

function generateAccountNumber() {
  return Array.from({ length: 10 }, () => randomInt(rng, 0, 9)).join("");
}

// German IBAN format: DE + BLZ (8 digits) + account number (10 digits)
function generateIban(accountNumber: string) {
  // Zera Bank imaginary BLZ: 50010900 (German-style bank code)
  return `DE50 0109 00${accountNumber.slice(0, 4)} ${accountNumber.slice(4, 8)} ${accountNumber.slice(8)}`;
}

export const mockAccounts: Account[] = [
  {
    id: "acc_girokonto_01",
    userId: currentUser.id,
    type: "checking",
    name: "Girokonto Aktiv", // German checking account
    accountNumber: generateAccountNumber(),
    iban: generateIban("4821093765"),
    currency: "EUR", // Euro instead of GHS
    balance: 12480.0,
    availableBalance: 12180.0,
    status: "active",
    createdAt: "2024-02-14T09:00:00.000Z",
  },
  {
    id: "acc_tagesgeld_01",
    userId: currentUser.id,
    type: "savings",
    name: "TagesgeldPlus", // German savings account
    accountNumber: generateAccountNumber(),
    iban: generateIban("9038271650"),
    currency: "EUR",
    balance: 28930.32,
    availableBalance: 28930.32,
    interestRate: 4.5,
    status: "active",
    createdAt: "2024-02-14T09:05:00.000Z",
  },
  {
    id: "acc_geschaeftskonto_01",
    userId: currentUser.id,
    type: "business",
    name: "Zera Bank Geschäftskonto", // German business account
    accountNumber: generateAccountNumber(),
    iban: generateIban("5571928034"),
    currency: "EUR",
    balance: 64210.55,
    availableBalance: 61900.55,
    status: "active",
    createdAt: "2024-08-02T11:30:00.000Z",
  },
  {
    id: "acc_fremdwaehrung_01",
    userId: currentUser.id,
    type: "foreign",
    name: "USD-Fremdwährungskonto",
    accountNumber: generateAccountNumber(),
    iban: generateIban("3309187264"),
    currency: "USD",
    balance: 3120.4,
    availableBalance: 3120.4,
    status: "active",
    createdAt: "2025-01-10T08:15:00.000Z",
  },
];

export const totalBalance = mockAccounts
  .filter((a) => a.currency === "EUR")
  .reduce((sum, a) => sum + a.balance, 0);
