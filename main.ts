import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the umbrella's own voice: it staged its own disappearance
// as a loyalty test, and the replacement golf umbrella failed it for you.
const line =
  "I didn't vanish — I checked into the taxi's lost-and-found to see if you missed me, and your brand-new golf umbrella answered before the rain even stopped.";

const words = line.trim().split(/\s+/).length;
if (line.length > 280 || line.includes("\n") || words < 5) {
  throw new Error("entry must be one quotable line of at most 280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
