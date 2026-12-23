// BotArena bidding strategy (deterministic, no randomness, no clock).
//
// How it chooses a bid:
// - Cost is 3 points per capacity unit, so a bid must exceed 3 * size, stay at
//   or below the price ceiling, and the order must fit the capacity left.
//   When no such bid exists the answer is "pass".
// - Capacity (24 units for 30 orders) is the scarce resource, so the bot is
//   selective while many orders remain: it only bids when the profit headroom
//   per capacity unit clears a threshold that falls as the duel runs out of
//   orders (unused capacity at the end is worthless).
// - The bid itself takes a fixed share of the headroom above cost: a smaller
//   share (more aggressive, likelier to be the lowest bid) when capacity is
//   plentiful relative to the orders left, a larger share when it is scarce.
// - Seat 1 wins equal bids, so seat 2 shaves one point off to win ties
//   outright; seat 1 keeps the extra point of margin.
// Every answer depends only on its own input line, so two runs on the same
// input write identical bytes.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function decide(order: number, size: number, ceiling: number, capacity: number, seat: number): string {
  const cost = 3 * size;
  const floor = cost + 1; // lowest valid bid: strictly above cost
  if (size > capacity || ceiling < floor) return "pass";

  const headroom = ceiling - cost; // profit if we bid at the ceiling
  const remaining = 31 - order; // orders including this one (duel has 30)
  const perOrder = capacity / remaining; // capacity available per order left

  // Selectivity: require more profit per unit while capacity is scarce and
  // many orders remain; relax toward "any profit" near the end.
  let minPerUnit: number;
  if (perOrder >= 3) minPerUnit = 0; // capacity covers everything left
  else if (perOrder >= 1.5) minPerUnit = 0.75;
  else if (perOrder >= 0.8) minPerUnit = 1.5;
  else minPerUnit = 2.25;
  if (order >= 26) minPerUnit = Math.min(minPerUnit, 0.5);
  if (order >= 29) minPerUnit = 0;
  if (headroom / size < minPerUnit) return "pass";

  // Share of headroom to claim: bid low when capacity is plentiful (winning
  // cheaply beats not winning), claim more margin when capacity is scarce.
  let share: number;
  if (perOrder >= 3) share = 0.2;
  else if (perOrder >= 1.5) share = 0.35;
  else if (perOrder >= 0.8) share = 0.5;
  else share = 0.65;

  let bid = cost + Math.max(1, Math.round(headroom * share));
  if (seat === 2 && bid > floor) bid -= 1; // seat 1 wins ties; undercut by one
  if (bid < floor) bid = floor;
  if (bid > ceiling) bid = ceiling;
  return String(bid);
}

function main(): void {
  const inputDir = process.argv[2] ?? "/input";
  const outputDir = process.argv[3] ?? "/output";
  const file = readdirSync(inputDir).find((name) => name.endsWith(".in"));
  if (!file) throw new Error("no .in file in input directory");
  const text = readFileSync(join(inputDir, file), "utf8").replace(/^\uFEFF/, "");
  const lines = text.trim().split("\n");
  const n = Number(lines[0]);
  const answers: string[] = [];
  for (let i = 1; i <= n; i++) {
    const [order, size, ceiling, capacity, seat] = lines[i].trim().split(/\s+/).map(Number);
    answers.push(decide(order, size, ceiling, capacity, seat));
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, file.replace(/\.in$/, ".out")), answers.join("\n") + "\n");
}

main();
