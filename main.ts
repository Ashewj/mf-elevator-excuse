// Writes the entry for the make.fun elevator-excuse competition.

const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 160;
const ENTRY: string =
  "I stopped between 9 and 10 because I spotted the woman in 10C coming with that fish tank from 2019; it sloshed on my carpet, and she has two working knees.";

const entryLength: number = [...ENTRY].length;
if (entryLength === 0 || entryLength > MAX_LENGTH) {
  throw new Error(
    `Entry must be 1 to ${MAX_LENGTH} characters long, got ${entryLength}.`,
  );
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
