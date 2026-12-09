// The One-Sentence Office Joke-Off
// Writes one original office-life joke — exactly one sentence, under 200
// characters — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { writeFileSync, mkdirSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My performance review said I 'bring great energy to the team,' which is corporate for 'we have no idea what you do.'";

// Gate: 1-199 characters, exactly one line, not only whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters, must be 1-199`);
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("entry must be a single line with no newline");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

checkGate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verify: read the file back and confirm it is byte-for-byte the
// entry — same characters and same byte length — with the gate still
// passing, before exiting successfully.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from entry");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("round-trip verification failed: entry.txt byte length differs");
}
checkGate(back);
