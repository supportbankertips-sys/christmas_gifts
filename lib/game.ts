import { randomInt, randomUUID } from "crypto";

/**
 * Demo-safe default prize table. Operators must set legally reviewed odds and
 * fund the prize pool before enabling real-money play. Never choose outcomes in
 * the browser. randomInt uses a cryptographically secure source.
 */
export const DEFAULT_PRIZES = [
  { amount: 100, weight: 4200 },
  { amount: 200, weight: 2500 },
  { amount: 500, weight: 1600 },
  { amount: 1000, weight: 900 },
  { amount: 2500, weight: 500 },
  { amount: 5000, weight: 250 },
  { amount: 10000, weight: 50 }
];

export function choosePrize(table = DEFAULT_PRIZES) {
  const total = table.reduce((n, p) => n + p.weight, 0);
  if (!total || table.some(p => p.amount < 100 || p.amount > 10000 || p.weight < 0))
    throw new Error("Invalid prize configuration");
  let roll = randomInt(total);
  for (const prize of table) {
    if (roll < prize.weight) return prize.amount;
    roll -= prize.weight;
  }
  throw new Error("Prize selection failed");
}
export const newReference = () => `CG-${randomUUID()}`;
