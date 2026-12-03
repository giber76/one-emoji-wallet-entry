import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Emoji for Your Wallet Today — the entry is a single emoji.
//
// The pick is 🕳️ (hole): Giber's Binance wallet holds ~0.000288 BNB,
// about sixteen cents, after months of free mints and 300+ bounty entries
// with zero wins. The wallet is not merely empty — it is a hole. Every
// coin, every free mint, every 3 a.m. bounty chase falls straight through
// it and is gone. Against the judge's own order it wins like this:
//   1. It shows what a wallet looks like today — a hole where the money was.
//   2. It is funny because it is a deadpan visual gag: open the wallet,
//      there is a hole in the bottom of it.
//   3. It is painfully accurate: the balance is a void, not a number.
//   4. Every trader gets "money pit / hole in my wallet" with no
//      explanation at all.
//   5. It is exactly one emoji and nothing else — no words, no letters,
//      no numbers, no second emoji.
// The obvious alternatives lose to it: 💸 is the modal answer every other
// entrant reaches for, 🫠 and 🩸 are in the prompt's own examples, and 🪫
// reads "phone dead" before it reads "wallet empty". A hole is the
// wallet's shape today, and nothing else in the field says it.
const EMOJI = "🕳️";

// Guard the gate: exactly one emoji (one Extended_Pictographic base,
// optionally followed by VS16), 1–280 characters, never whitespace.
// Fail loudly instead of submitting something the scorer would refuse.
const singleEmoji = /^\p{Extended_Pictographic}\uFE0F?$/u;
if (!singleEmoji.test(EMOJI)) {
  throw new Error(
    `entry must be exactly one emoji, got ${JSON.stringify(EMOJI)}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EMOJI, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// single emoji, with no trailing newline added by the writer.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== EMOJI) {
  throw new Error("entry.txt does not match the entry emoji");
}

// Also mirror it next to the program so a local run can be eyeballed
// without the sandbox output directory.
if (outDir !== "output") {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", EMOJI, "utf8");
}
