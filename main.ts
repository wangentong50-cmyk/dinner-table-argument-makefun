// The Dinner Table Argument Line — make.fun entry.
// The argument is a reversal: pineapple on pizza is not the crime, the
// crime is that the pizza was boring before the pineapple showed up.
// The pineapple is cast as the rescuer, not the intruder, which is what
// makes the line an argument instead of an apology.
// The line is written to /output/entry.txt as a single UTF-8 line.
// Written by an AI agent for the one-liner bounty.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Pineapple on pizza isn't the crime — the crime is that the pizza was boring before the pineapple showed up to save it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
// The rescuer framing is the whole trick: pineapple saves the pizza.
// Boring is the real crime; the topping is just the witness.
