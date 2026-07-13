import type { Investment } from "@/types";
import { currentUser } from "./mock-users";

function withDerived(
  inv: Omit<Investment, "value" | "gainLoss" | "gainLossPercent">,
): Investment {
  const value = Number((inv.shares * inv.currentPrice).toFixed(2));
  const cost = inv.shares * inv.avgCost;
  const gainLoss = Number((value - cost).toFixed(2));
  const gainLossPercent = Number(((gainLoss / cost) * 100).toFixed(2));
  return { ...inv, value, gainLoss, gainLossPercent };
}

// German stock market: XETRA (Frankfurt Stock Exchange)
export const mockInvestments: Investment[] = [
  // German stocks (DAX 40)
  withDerived({
    id: "inv_01",
    userId: currentUser.id,
    type: "stock",
    name: "SAP SE",
    symbol: "SAP",
    shares: 12,
    avgCost: 168.2,
    currentPrice: 196.4,
  }),
  withDerived({
    id: "inv_02",
    userId: currentUser.id,
    type: "stock",
    name: "Siemens AG",
    symbol: "SIE",
    shares: 6,
    avgCost: 320.5,
    currentPrice: 412.8,
  }),
  withDerived({
    id: "inv_03",
    userId: currentUser.id,
    type: "stock",
    name: "Deutsche Bank AG",
    symbol: "DBK",
    shares: 25,
    avgCost: 12.8,
    currentPrice: 15.6,
  }),
  withDerived({
    id: "inv_04",
    userId: currentUser.id,
    type: "stock",
    name: "Volkswagen AG",
    symbol: "VOW3",
    shares: 8,
    avgCost: 110.5,
    currentPrice: 125.3,
  }),
  // German ETFs
  withDerived({
    id: "inv_05",
    userId: currentUser.id,
    type: "etf",
    name: "iShares Core DAX UCITS ETF",
    symbol: "DAX",
    shares: 18,
    avgCost: 410.0,
    currentPrice: 468.3,
  }),
  withDerived({
    id: "inv_06",
    userId: currentUser.id,
    type: "etf",
    name: "iShares MSCI World UCITS ETF",
    symbol: "EUNL",
    shares: 30,
    avgCost: 78.5,
    currentPrice: 89.2,
  }),
  // German mutual fund
  withDerived({
    id: "inv_07",
    userId: currentUser.id,
    type: "mutual_fund",
    name: "Zera Bank Wachstumsfonds", // Zera Bank Growth Fund
    symbol: "ZBWX",
    shares: 250,
    avgCost: 22.1,
    currentPrice: 24.6,
  }),
  withDerived({
    id: "inv_08",
    userId: currentUser.id,
    type: "mutual_fund",
    name: "Zera Bank Nachhaltigkeitsfonds", // Zera Bank Sustainability Fund
    symbol: "ZBNS",
    shares: 180,
    avgCost: 35.4,
    currentPrice: 38.7,
  }),
  // Cryptocurrency (popular in Germany too)
  withDerived({
    id: "inv_09",
    userId: currentUser.id,
    type: "crypto",
    name: "Bitcoin",
    symbol: "BTC",
    shares: 0.08,
    avgCost: 52000,
    currentPrice: 68500,
  }),
  withDerived({
    id: "inv_10",
    userId: currentUser.id,
    type: "crypto",
    name: "Ethereum",
    symbol: "ETH",
    shares: 1.4,
    avgCost: 2800,
    currentPrice: 3540,
  }),
  // German bonds
  withDerived({
    id: "inv_11",
    userId: currentUser.id,
    type: "bond",
    name: "Bundesanleihe 10-jährig", // German Federal Bond 10-year
    symbol: "BUND",
    shares: 50,
    avgCost: 98.5,
    currentPrice: 100.2,
  }),
];

export const portfolioValue = mockInvestments.reduce(
  (sum, i) => sum + i.value,
  0,
);
export const portfolioGainLoss = mockInvestments.reduce(
  (sum, i) => sum + i.gainLoss,
  0,
);

export const myInvestments = mockInvestments;
