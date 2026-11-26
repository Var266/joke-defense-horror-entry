import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const entryText: string =
  "My sleep tracker says I got up fourteen times last night and walked to the kitchen. I woke up locked inside the pantry with the key still hanging on the other side of the door.";

function countSentences(text: string): number {
  return (text.match(/[.!?]+(?=\s|$)/g) ?? []).length;
}

function validateEntry(text: string): void {
  const length = text.length;
  if (length < 1 || length > 400) {
    throw new Error(`Entry length ${length} is outside the 1-400 character gate.`);
  }
  const sentences = countSentences(text);
  if (sentences !== 2) {
    throw new Error(`Entry must contain exactly two sentences, found ${sentences}.`);
  }
}

validateEntry(entryText);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entryText, "utf8");
console.log(entryText);
