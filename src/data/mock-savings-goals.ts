import type { SavingsGoal } from "@/types";
import { currentUser } from "./mock-users";

export const mockSavingsGoals: SavingsGoal[] = [
  { id: "goal_01", userId: currentUser.id, name: "New Home Deposit", icon: "Home", targetAmount: 50000, currentAmount: 34000, monthlyContribution: 1200, targetDate: "2027-03-01T00:00:00.000Z", createdAt: "2025-02-01T00:00:00.000Z" },
  { id: "goal_02", userId: currentUser.id, name: "Emergency Fund", icon: "ShieldCheck", targetAmount: 10000, currentAmount: 8200, monthlyContribution: 400, targetDate: "2026-12-01T00:00:00.000Z", createdAt: "2024-09-01T00:00:00.000Z" },
  { id: "goal_03", userId: currentUser.id, name: "Japan Trip", icon: "Plane", targetAmount: 6000, currentAmount: 2150, monthlyContribution: 250, targetDate: "2027-01-15T00:00:00.000Z", createdAt: "2025-11-01T00:00:00.000Z" },
  { id: "goal_04", userId: currentUser.id, name: "New Laptop", icon: "Laptop", targetAmount: 3500, currentAmount: 3500, monthlyContribution: 0, targetDate: "2026-05-01T00:00:00.000Z", createdAt: "2025-08-01T00:00:00.000Z" },
];
