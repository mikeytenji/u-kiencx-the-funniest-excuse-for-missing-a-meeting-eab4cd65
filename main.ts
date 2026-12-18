import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "Sorry, my calendar reminded me so early I confidently forgot the meeting in advance.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return isAbsolute(fromEnv) ? fromEnv : resolve(fromEnv);
  }
  return "/output";
}

function validate(text: string): void {
  const words = text.split(" ").filter((w) => w.length > 0);
  if (text.length < 1 || text.length > 150) {
    throw new Error("entry line must be 1 to 150 characters");
  }
  if (words.length > 20) {
    throw new Error("entry line must be at most 20 words");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry line must be one complete sentence");
  }
  const first = text.charAt(0);
  if (first !== first.toUpperCase()) {
    throw new Error("entry line must start with a capital letter");
  }
  if (text.includes("  ")) {
    throw new Error("entry line must not contain double spaces");
  }
  if (text.includes("!") || text.includes("?")) {
    throw new Error("entry line must be one declarative sentence");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      throw new Error("entry must be a single printable line");
    }
  }
}

function main(): void {
  const text = LINE.trim();
  validate(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + String.fromCharCode(10), "utf8");
}

main();
