import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "The Wi-Fi router, a small blinking box that carried a household's entire social life through the air, was unplugged and plugged back in whenever anything went wrong.";
const OUTPUT_PATH = "/output/entry.txt";

function writePlacard(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Placard must be 1 to 280 characters, got ${text.length}.`);
  }
  if (text.trim().split(".").filter((part) => part.trim()).length !== 1) {
    throw new Error("Placard must be a single sentence.");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

writePlacard(PLACARD);
console.log(`Wrote ${PLACARD.length}-character placard to ${OUTPUT_PATH}.`);
