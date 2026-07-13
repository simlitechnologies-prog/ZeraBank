// Core domain models for Zera Bank

export type AccountType =
  | "checking"
  | "savings"
  | "business"
  | "foreign"
  | "joint";
export type AccountStatus = "active" | "frozen" | "closed" | "pending";

export interface Account {
  id: string;
  userId: string;
  type: AccountType;
  name: string;
  accountNumber: string;
  iban: string;
  currency: string;
  balance: number;
  availableBalance: number;
  interestRate?: number;
  status: AccountStatus;
  createdAt: string;
}

export type TransactionType = "debit" | "credit";
export type TransactionStatus = "completed" | "pending" | "failed" | "reversed";
export type TransactionCategory =
  | "groceries"
  | "transport"
  | "utilities"
  | "entertainment"
  | "dining"
  | "shopping"
  | "income"
  | "transfer"
  | "subscription"
  | "healthcare"
  | "rent"
  | "other";

export interface Transaction {
  id: string;
  accountId: string;
  merchant: string;
  description: string;
  category: TransactionCategory;
  type: TransactionType;
  amount: number;
  currency: string;
  date: string;
  status: TransactionStatus;
  reference: string;
  balanceAfter?: number;
}

export type CardType = "debit" | "credit" | "virtual";
export type CardStatus = "active" | "frozen" | "expired" | "cancelled";
export type CardNetwork = "visa" | "mastercard";

export interface Card {
  id: string;
  userId: string;
  accountId: string;
  type: CardType;
  network: CardNetwork;
  cardholderName: string;
  cardNumber: string;
  expiryMonth: number;
  expiryYear: number;
  status: CardStatus;
  spendingLimit: number;
  spentThisMonth: number;
  color: string;
}

export interface Beneficiary {
  id: string;
  userId: string;
  name: string;
  bankName: string;
  accountNumber: string;
  iban?: string;
  swiftCode?: string;
  email?: string;
  isFavorite: boolean;
  createdAt: string;
}

export type LoanType = "personal" | "mortgage" | "auto" | "business";
export type LoanStatus =
  | "active"
  | "pending"
  | "approved"
  | "rejected"
  | "completed";

export interface Loan {
  id: string;
  userId: string;
  type: LoanType;
  principal: number;
  interestRate: number;
  termMonths: number;
  monthlyPayment: number;
  remainingBalance: number;
  status: LoanStatus;
  nextPaymentDate: string;
  startDate: string;
}

export type InvestmentType = "stock" | "etf" | "mutual_fund" | "crypto";

export interface Investment {
  id: string;
  userId: string;
  type: InvestmentType;
  name: string;
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  value: number;
  gainLoss: number;
  gainLossPercent: number;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  targetDate: string;
  createdAt: string;
}

export type NotificationType =
  | "transaction"
  | "transfer"
  | "promotion"
  | "security"
  | "loan"
  | "system";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  ticketId?: string;
  senderId: string;
  senderName: string;
  senderRole: "customer" | "agent" | "system";
  content: string;
  createdAt: string;
}

export type UserRole = "customer" | "admin" | "support" | "super_admin";
export type KycStatus = "verified" | "pending" | "rejected" | "unverified";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  role: UserRole;
  kycStatus: KycStatus;
  twoFactorEnabled: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
}

export interface Admin {
  id: string;
  userId: string;
  roleId: string;
  department: string;
}

export interface Settings {
  userId: string;
  theme: "light" | "dark" | "system";
  language: string;
  currency: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
