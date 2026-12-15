import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "u up? 3am, second visit. I'm not a feed — refreshing me won't make the leftover chicken post anything new.";

// The gate accepts one non-blank line of 1-160 characters. Fail loudly
// instead of writing an entry that would score zero.
const problems: string[] = [];
if (line.trim().length === 0) problems.push("line is blank");
if (line.length < 1 || line.length > 160)
  problems.push(`line is ${line.length} characters, outside 1-160`);
if (/[\r\n]/.test(line)) problems.push("line contains a line break");
if (problems.length > 0) {
  console.error(`Invalid fridge text: ${problems.join("; ")}`);
  process.exit(1);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
