import { createRng, pick, pickWeighted, randomDateWithinDays } from "@/lib/seeded-random";
import type { SupportTicket, TicketPriority, TicketStatus } from "@/types";
import { currentUser, mockUsers } from "./mock-users";

const SUBJECTS = [
  "Unable to complete international transfer",
  "Card declined at merchant",
  "Question about loan repayment schedule",
  "Request to increase card spending limit",
  "Dispute a transaction charge",
  "Update phone number on file",
  "App crashes when opening Investments tab",
  "Delay in receiving physical debit card",
  "Clarify foreign exchange rate applied",
  "Request statement for tax purposes",
];

const CATEGORIES = ["Account", "Cards", "Transfers", "Loans", "Technical", "Billing"];

export function generateSupportTickets(count = 50): SupportTicket[] {
  const rng = createRng(404);
  const tickets: SupportTicket[] = [];

  for (let i = 0; i < count; i++) {
    const createdAt = randomDateWithinDays(rng, 120);
    const status = pickWeighted<TicketStatus>(rng, [
      { value: "open", weight: 20 },
      { value: "in_progress", weight: 20 },
      { value: "resolved", weight: 40 },
      { value: "closed", weight: 20 },
    ]);
    tickets.push({
      id: `tkt_${(i + 1).toString().padStart(3, "0")}`,
      userId: i % 5 === 0 ? currentUser.id : pick(rng, mockUsers).id,
      subject: pick(rng, SUBJECTS),
      category: pick(rng, CATEGORIES),
      status,
      priority: pickWeighted<TicketPriority>(rng, [
        { value: "low", weight: 30 },
        { value: "medium", weight: 40 },
        { value: "high", weight: 20 },
        { value: "urgent", weight: 10 },
      ]),
      createdAt: createdAt.toISOString(),
      updatedAt: randomDateWithinDays(rng, 10).toISOString(),
    });
  }
  return tickets;
}

export const mockSupportTickets = generateSupportTickets(50);

export const myTickets = mockSupportTickets.filter((t) => t.userId === currentUser.id);
