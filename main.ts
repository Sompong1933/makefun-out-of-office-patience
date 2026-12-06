// main.ts — writes the one-line out-of-office auto-reply entry to /output/entry.txt.
// Entry for make.fun bounty "Out of Office, Out of Patience".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry.txt must be 1-160 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
if (!/^Thank you for your email\./.test(text)) {
  throw new Error("entry must open like a real out-of-office auto-reply");
}
if (!/\.$/.test(text)) {
  throw new Error("entry must end on its punchline, with a full stop");
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
