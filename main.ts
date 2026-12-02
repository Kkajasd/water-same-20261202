// Apakah semua air sama? — make.fun entry (program/v1).
// Node 22 stdlib only, no network. Writes one witty Indonesian
// one-liner to /output/entry.txt. Deterministic: same text every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — kalau semua air sama, kenapa air laut bikin haus, air mata bikin pilu, dan air mineral bikin dompet menangis?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const chars = [...ENTRY].length;
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  console.error("GATE FAIL: entry must be exactly one line");
  process.exit(1);
}
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
if (chars < 1 || chars > 140) {
  console.error("GATE FAIL: entry must be 1-140 characters");
  process.exit(1);
}
console.log("gate OK: UTF-8, 1-140 chars, non-blank, single line");
