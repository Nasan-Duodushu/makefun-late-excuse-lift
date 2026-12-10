// The Funniest One-Line Excuse for Being Late — the lift's farewell tour.
import { mkdir, writeFile } from "node:fs/promises";

const floors: readonly string[] = ["9", "8", "7", "6", "5", "4", "3", "2"];
const passengersWhoGotOut = 0;

function excuse(): string {
  return (
    `Sorry — my lift stopped at all ${floors.length} floors to let ` +
    `${passengersWhoGotOut === 0 ? "nobody" : "somebody"} out, like it was doing a farewell tour.`
  );
}

// Self-check against the 120-character gate before anything is written.
const line = excuse();
if (line.includes("\n") || line.length < 1 || line.length > 120) {
  throw new Error(`out of gate: ${line.length} chars`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", line + "\n", "utf8");
console.log(line);
