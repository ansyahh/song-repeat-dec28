// Entry for the make.fun one-line bounty:
// "The Song on Repeat in Your Headphones the Longest".
// Writes exactly one line to /output/entry.txt and verifies it by reading back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The line is assembled from its beats so each piece stays easy to revise:
// the song and how long it has looped, then the exact second and lyric
// that make my thumb reach for replay.
const beats: string[] = [
  "Radiohead's 'Let Down,' three winters on late buses home:",
  "at 3:48 'one day I am gonna grow wings' blooms between the left-right guitars,",
  "and my thumb hits replay before the last chord fades.",
];

function buildLine(parts: string[]): string {
  const line = parts.join(" ").trim();
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry length ${count} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  return line;
}

function main(): void {
  const line = buildLine(beats);
  const payload = Buffer.from(line, "utf8");

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, payload);

  const readBack = readFileSync(OUTPUT_PATH);
  if (!readBack.equals(payload)) {
    throw new Error("read-back bytes differ from written bytes");
  }

  console.log(`wrote ${[...line].length} characters to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
