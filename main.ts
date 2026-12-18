// A single excuse, rehearsed until it nearly sounds like planning.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const chosenExcuse =
  "Sorry, my calendar reminded me so early I confidently forgot the meeting in advance.";

const lineBreak = String.fromCharCode(10);
const blank = String.fromCharCode(32);

function reject(why: string): never {
  throw new Error("excuse refused: " + why);
}

function splitWords(text: string): string[] {
  return text.split(blank).filter((chunk) => chunk.length > 0);
}

function tallyGlyph(text: string, glyph: string): number {
  let seen = 0;
  for (const ch of text) {
    if (ch === glyph) seen += 1;
  }
  return seen;
}

function hidesControlGlyph(text: string): boolean {
  for (const ch of text) {
    const point = ch.codePointAt(0) as number;
    if (point < 32 || point === 127) return true;
  }
  return false;
}

function opensWithCapital(text: string): boolean {
  const head = text.codePointAt(0) as number;
  return head >= 65 && head <= 90;
}

function shoutsSomewhere(text: string): boolean {
  // A calm excuse never yells: flag any long all-capital word.
  for (const word of splitWords(text)) {
    const letters = [...word].filter((ch) => {
      const point = ch.codePointAt(0) as number;
      return (point >= 65 && point <= 90) || (point >= 97 && point <= 122);
    });
    if (letters.length > 3 && letters.every((ch) => ch === ch.toUpperCase())) {
      return true;
    }
  }
  return false;
}

function vetExcuse(text: string): void {
  if (shoutsSomewhere(text)) reject("shouting words are not an excuse");
  if (text.length < 1 || text.length > 150) reject("length outside 1-150");
  if (splitWords(text).length > 20) reject("over the twenty word cap");
  if (!text.endsWith(".")) reject("closing full stop missing");
  if (tallyGlyph(text, ".") !== 1) reject("one sentence only");
  if (tallyGlyph(text, "!") > 0) reject("no exclamation marks");
  if (tallyGlyph(text, "?") > 0) reject("no question marks");
  if (!opensWithCapital(text)) reject("first letter must be capital");
  if (hidesControlGlyph(text)) reject("control characters banned");
  if (text.includes(blank + blank)) reject("double space found");
  if (text.trim() !== text) reject("stray edge whitespace");
}

function outputFolder(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (!configured) return "/output";
  return isAbsolute(configured) ? configured : resolve(configured);
}

function publishEntry(): void {
  vetExcuse(chosenExcuse);
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), chosenExcuse + lineBreak, "utf8");
  console.log("entry ready at " + chosenExcuse.length + " characters");
}

publishEntry();
