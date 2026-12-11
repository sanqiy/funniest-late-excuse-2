// funniest-late-excuse-2
// Writes one original one-line excuse for being late to /output/entry.txt
// and prints it to stdout. Gate: UTF-8 text, 1-200 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I was early — I just took a wrong turn into yesterday and had to wait for today to catch up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
