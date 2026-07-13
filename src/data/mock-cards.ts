import { createRng, randomInt } from "@/lib/seeded-random";
import type { Card } from "@/types";
import { currentUser } from "./mock-users";
import { mockAccounts } from "./mock-accounts";

const rng = createRng(55);

function generateCardNumber() {
  return Array.from({ length: 4 }, () => randomInt(rng, 1000, 9999)).join(" ");
}

// German-style colors (more conservative banking palette)
const COLORS = ["#1A2A3A", "#003D7A", "#005C8A", "#1A6B4A", "#2C3E50"];

export const mockCards: Card[] = [
  {
    id: "karte_01",
    userId: currentUser.id,
    accountId: mockAccounts[0].id,
    type: "debit",
    network: "visa",
    cardholderName: `${currentUser.firstName} ${currentUser.lastName}`,
    cardNumber: generateCardNumber(),
    expiryMonth: 9,
    expiryYear: 28,
    status: "active",
    spendingLimit: 5000,
    spentThisMonth: 1820.4,
    color: COLORS[0],
    // German card features
    cardType: "Standard",
    issuingBank: "Zera Bank AG",
    contactless: true,
    atmWithdrawalLimit: 1000,
  },
  {
    id: "karte_02",
    userId: currentUser.id,
    accountId: mockAccounts[0].id,
    type: "virtual",
    network: "mastercard",
    cardholderName: `${currentUser.firstName} ${currentUser.lastName}`,
    cardNumber: generateCardNumber(),
    expiryMonth: 3,
    expiryYear: 27,
    status: "active",
    spendingLimit: 1000,
    spentThisMonth: 240.0,
    color: COLORS[1],
    cardType: "Digital",
    issuingBank: "Zera Bank AG",
    contactless: true,
    atmWithdrawalLimit: 0, // Virtual cards can't withdraw ATM
  },
  {
    id: "karte_03",
    userId: currentUser.id,
    accountId: mockAccounts[2].id,
    type: "credit",
    network: "visa",
    cardholderName: `${currentUser.firstName} ${currentUser.lastName}`,
    cardNumber: generateCardNumber(),
    expiryMonth: 11,
    expiryYear: 29,
    status: "frozen",
    spendingLimit: 10000,
    spentThisMonth: 3420.0,
    color: COLORS[4],
    cardType: "Premium",
    issuingBank: "Zera Bank AG",
    contactless: true,
    atmWithdrawalLimit: 2000,
    creditLimit: 10000,
    interestRate: 14.99, // German-style APR
    cashbackPercentage: 0.5,
  },
  // Adding a German-style Girocard (EC card)
  {
    id: "karte_04",
    userId: currentUser.id,
    accountId: mockAccounts[0].id,
    type: "debit",
    network: "girocard",
    cardholderName: `${currentUser.firstName} ${currentUser.lastName}`,
    cardNumber: generateCardNumber(),
    expiryMonth: 5,
    expiryYear: 27,
    status: "active",
    spendingLimit: 3000,
    spentThisMonth: 1250.8,
    color: COLORS[3],
    cardType: "Standard",
    issuingBank: "Zera Bank AG",
    contactless: true,
    atmWithdrawalLimit: 800,
    isGirocard: true, // German-specific feature
  },
];
